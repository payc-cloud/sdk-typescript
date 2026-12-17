import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { text } from "node:stream/consumers";
import { once } from "node:events";
import { PayC, PayCPst, operations } from "@payc/sdk";
const requests = [];
let response;
const server = createServer(async (req, res) => {
  requests.push({
    url: req.url,
    method: req.method,
    auth: req.headers.authorization,
    type: req.headers["content-type"],
    body: await text(req),
  });
  res.writeHead(response.status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(response.body));
});
before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
});
after(() => server.close());
function local(url, init) {
  assert.equal(new URL(url).origin, "https://app.cpagos.cl");
  assert.equal(init.redirect, "error");
  return fetch(
    "http://127.0.0.1:" + server.address().port + new URL(url).pathname,
    init,
  );
}
const clients = {
  comercio: new PayC({ perfil: "comercio", token: "secret", fetch: local }),
  pst: new PayCPst({ perfil: "pst", token: "secret-pst", fetch: local }),
};
const link = {
  buy_order: 345,
  amount: 500,
  session_id: "a+b 1",
  returnUrl: "https://shop.example/ok?a=1&b=2",
};
const fields = {
  ...link,
  uuid: "abc",
  nombre: "María Paz",
  page: 2,
  fecha: "2026-12-01",
  referencia: "r-1",
  fecha_cargo: "2026-11-28",
  monto: 700,
  orden_compra: "999999999999999999",
  anulacion_id: 52,
};
const results = {
  generarLink: {
    uuid: "abc",
    status: "Existent",
    redirect: "https://app.cpagos.cl/checkout",
  },
  obtenerEstado: { data: { estado: "REJECTED" }, detalle: "Rechazo" },
  actualizarDatosPago: { data: { uuid: "abc", nombre: "María Paz" } },
  listarPagos: { pagos: [] },
  listarAnulaciones: { pagos: [] },
  obtenerAnulacion: { pago: {} },
  obtenerPago: { pago: {} },
  listarAbonos: { abonos: [] },
  obtenerAbono: { abono: [] },
  solicitarAnulacion: {
    data: { estado: "PENDIENTE", solicitud_id: 42 },
    error: null,
  },
  estadoSolicitudAnulacion: {
    data: { estado: "APROBADA_PARCIAL", solicitud_id: 42 },
    error: null,
  },
  anularDirecto: {
    data: { estado: "EN_REVISION", anulacion_id: 52 },
    error: null,
  },
  estadoAnulacionDirecta: {
    data: { estado: "ANULADA", anulacion_id: 52 },
    error: null,
  },
  cobrarInscripcion: { data: { estado: "IN_REVIEW" }, error: null },
  obtenerCobro: { data: { estado: "AUTHORIZED" }, error: null },
  registrarPagoEpac: { data: { pago_id: 1 }, error: null },
  obtenerPagoEpac: { data: { pago_id: 1 }, error: null },
  inscribirTarjeta: { data: { estado: "PENDIENTE" }, error: null },
  obtenerInscripcion: { data: { estado: "ACTIVA" }, error: null },
  eliminarInscripcion: { data: { estado: "ELIMINADA" }, error: null },
};
for (const perfil of ["comercio", "pst"]) {
  const catalog = operations.filter((op) => op.perfil === perfil);
  test(perfil + " cobertura", () => {
    assert.equal(catalog.length, perfil === "pst" ? 11 : 18);
    assert.equal(new Set(catalog.map((o) => o.command)).size, catalog.length);
  });
  for (const op of catalog)
    test(perfil + " " + op.command, async () => {
      const input = Object.fromEntries(op.required.map((k) => [k, fields[k]]));
      if (op.fields.colegium_id) input.colegium_id = "001";
      if (op.id === "estadoSolicitudAnulacion") input.solicitud_id = 42;
      if (op.id === "obtenerPagoEpac") input.referencia = "r-1";
      if (op.id === "registrarPagoEpac") input["cargo[cuenta]"] = "00123";
      response = {
        status: op.statuses.includes(202) ? 202 : op.statuses[0],
        body: results[op.id],
      };
      const count = requests.length;
      assert.deepEqual(
        await clients[perfil][op.group][op.method](input),
        response.body,
      );
      assert.equal(requests.length, count + 1);
      const req = requests.at(-1);
      assert.equal(
        req.auth,
        perfil === "pst" ? "Bearer secret-pst" : "Bearer secret",
      );
      assert.equal(
        req.method,
        op.path.includes("{") || op.id === "listarAbonos" ? "GET" : "POST",
      );
      assert.equal(
        req.url,
        op.path.replace(/{(\w+)}/g, (_, k) => input[k]),
      );
      if (req.method === "GET") assert.equal(req.body, "");
      else if (op.id === "actualizarDatosPago") {
        assert.equal(req.type, "application/json");
        assert.deepEqual(JSON.parse(req.body), input);
      } else {
        assert.match(req.type, /^application\/x-www-form-urlencoded/);
        assert.deepEqual(
          Object.fromEntries(new URLSearchParams(req.body)),
          Object.fromEntries(
            Object.entries(input).map(([k, v]) => [k, String(v)]),
          ),
        );
      }
    });
}
test("errores de negocio y autenticación con HTTP 200", async () => {
  for (const [error, code] of [
    ["Orden pagada", "API"],
    ["Acceso no autorizado", "AUTENTICACION"],
  ]) {
    response = { status: 200, body: { error } };
    await assert.rejects(clients.comercio.pagos.generarLink(link), {
      code,
      status: 200,
    });
  }
});
test("rechaza montos inválidos antes de enviar", async () => {
  const count = requests.length;
  await assert.rejects(
    clients.comercio.pagos.generarLink({ ...link, amount: 1.5 }),
    { code: "VALIDACION" },
  );
  assert.equal(requests.length, count);
});
