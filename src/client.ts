import { setTimeout as sleep } from "node:timers/promises";

export interface Field {
  type: "string" | "integer";
  minimum?: number;
  maximum?: number;
  maxLength?: number;
  pattern?: string;
  format?: string;
}
export interface Operation {
  perfil: "comercio" | "pst";
  id: string;
  path: string;
  verb: "GET" | "POST";
  command: string;
  group: string;
  method: string;
  summary: string;
  confirm?: string;
  fields: Record<string, Field>;
  required: string[];
  json: boolean;
  statuses: number[];
}
export type Input<T> = {
  [K in keyof T]: K extends "orden_compra" ? T[K] | string : T[K];
};
export interface RequestOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
}
export interface WaitOptions extends RequestOptions {
  esperar?: boolean;
}
export interface Config {
  perfil: "comercio" | "pst";
  token: string;
  timeoutMs?: number;
  fetch?: typeof fetch;
}
export type Call = <T>(
  id: string,
  input: Record<string, unknown>,
  options?: WaitOptions,
) => Promise<T>;
export class PayCError extends Error {
  constructor(
    public readonly code:
      | "VALIDACION"
      | "AUTENTICACION"
      | "API"
      | "TRANSPORTE"
      | "PROTOCOLO"
      | "ESPERA"
      | "CANCELADO",
    message: string,
    public readonly status?: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = "PayCError";
  }
}
function invalid(message: string): never {
  throw new PayCError("VALIDACION", message);
}
function valid(field: Field, key: string, value: unknown) {
  if (field.type === "integer") {
    if (key === "orden_compra")
      return (
        (typeof value === "string" || Number.isSafeInteger(value)) &&
        /^[1-9]\d{0,17}$/.test(String(value))
      );
    return (
      typeof value === "number" &&
      Number.isSafeInteger(value) &&
      value >= (field.minimum ?? 0) &&
      value <= (field.maximum ?? Number.MAX_SAFE_INTEGER)
    );
  }
  if (typeof value !== "string" || !value.trim()) return false;
  if (field.maxLength && [...value].length > field.maxLength) return false;
  if (field.pattern && !new RegExp(field.pattern).test(value)) return false;
  if (field.format === "date")
    return (
      /^\d{4}-\d\d-\d\d$/.test(value) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().startsWith(value)
    );
  if (field.format === "uri")
    return (
      URL.canParse(value) &&
      ["https:", "http:"].includes(new URL(value).protocol)
    );
  if (field.format === "email") return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  return true;
}
export function validate(op: Operation, input: Record<string, unknown>) {
  if (!input || typeof input !== "object" || Array.isArray(input))
    invalid("Se requiere un objeto.");
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(op.fields, key)) invalid("Parámetro desconocido.");
    if (value === undefined) continue;
    if (!valid(op.fields[key], key, value))
      invalid("Valor inválido para " + key);
    params.set(key, String(value));
  }
  for (const key of op.required) if (!params.has(key)) invalid("Falta " + key);
  function one(a: string, b: string) {
    if (params.has(a) === params.has(b))
      invalid("Indicá exactamente uno de " + a + " o " + b);
  }
  if (op.id === "estadoSolicitudAnulacion") one("uuid", "solicitud_id");
  if (op.id === "obtenerPagoEpac") one("pago_id", "referencia");
  if (
    op.perfil === "pst" &&
    Object.hasOwn(op.fields, "colegium_id") &&
    !params.has("pago_id")
  )
    one("colegium_id", "commerce_code");
  return params;
}
function object(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function checkResponse(op: Operation, status: number, result: unknown) {
  const bad = () =>
    new PayCError("PROTOCOLO", "Respuesta inesperada de PayC.", status);
  if (!object(result)) throw bad();
  const error = result.error;
  if (
    status === 401 ||
    status === 403 ||
    (typeof error === "string" && /token|acceso no autorizado/i.test(error))
  )
    throw new PayCError(
      "AUTENTICACION",
      "Credencial inválida o sin acceso.",
      status,
    );
  if (status >= 400 || error != null) {
    // Retain structured conflict details for reconciliation without echoing raw diagnostics.
    const message =
      error === "Orden pagada" ? error : "PayC rechazó la operación.";
    throw new PayCError("API", message, status, result.data);
  }
  if (!op.statuses.includes(status)) throw bad();
  if (op.id === "generarLink") {
    if (
      op.perfil === "pst" &&
      typeof result.message === "string" &&
      object(result.data) &&
      typeof result.data.url === "string" &&
      typeof result.data.token === "string" &&
      typeof result.data.uuid === "string"
    )
      return result;
    if (
      !["Created", "Existent"].includes(String(result.status)) ||
      typeof result.redirect !== "string" ||
      typeof result.uuid !== "string"
    )
      throw bad();
  } else if (op.verb === "GET") {
    const key =
      op.id === "listarAbonos"
        ? "abonos"
        : op.id === "obtenerAbono"
          ? "abono"
          : op.id.startsWith("listar")
            ? "pagos"
            : "pago";
    if (key === "pago" ? !object(result[key]) : !Array.isArray(result[key]))
      throw bad();
  } else {
    if (!object(result.data)) throw bad();
    if (
      ["solicitarAnulacion", "estadoSolicitudAnulacion"].includes(op.id) &&
      !Number.isSafeInteger(result.data.solicitud_id)
    )
      throw bad();
    if (
      ["anularDirecto", "estadoAnulacionDirecta"].includes(op.id) &&
      !Number.isSafeInteger(result.data.anulacion_id)
    )
      throw bad();
    if (op.id.endsWith("Epac") && !Number.isSafeInteger(result.data.pago_id))
      throw bad();
    if (
      op.id !== "actualizarDatosPago" &&
      !op.id.endsWith("Epac") &&
      typeof result.data.estado !== "string"
    )
      throw bad();
  }
  return result;
}
export function transport(
  config: Config,
  operations: readonly Operation[],
): Call {
  const { token, fetch: send = globalThis.fetch } = config;
  if (config.perfil !== operations[0].perfil)
    invalid("El perfil no corresponde al cliente.");
  if (typeof token !== "string" || !/^[!-~]+$/.test(token))
    invalid("Falta un App Token válido.");
  return async <T>(
    id: string,
    input: Record<string, unknown>,
    options: WaitOptions = {},
  ) => {
    const op = operations.find((o) => o.id === id);
    if (!op) return invalid("Operación no disponible.");
    const params = validate(op, input);
    const path = op.path.replace(/\{(\w+)\}/g, (_, key) =>
      encodeURIComponent(params.get(key)!),
    );
    const headers = new Headers({
      Authorization: "Bearer " + token,
      Accept: "application/json",
    });
    const body =
      op.verb === "GET"
        ? undefined
        : op.json
          ? JSON.stringify(Object.fromEntries(params))
          : params;
    if (op.json) headers.set("Content-Type", "application/json");
    const wait = id === "obtenerEstado" && options.esperar;
    const timeout =
      options.timeoutMs ?? config.timeoutMs ?? (wait ? 60000 : 15000);
    if (!Number.isSafeInteger(timeout) || timeout < 1 || timeout > 2147483647)
      invalid("Timeout inválido.");
    const deadline = AbortSignal.timeout(timeout);
    const signal = options.signal
      ? AbortSignal.any([deadline, options.signal])
      : deadline;
    try {
      for (let attempt = 0; ; attempt++) {
        signal.throwIfAborted();
        const res = await send("https://app.cpagos.cl" + path, {
          method: op.verb,
          headers,
          body,
          signal,
          redirect: "error",
        });
        const raw = await res.text();
        let value: unknown;
        try {
          value = JSON.parse(raw);
        } catch {
          if (res.status >= 400) value = {};
          else
            throw new PayCError(
              "PROTOCOLO",
              "PayC no devolvió JSON.",
              res.status,
            );
        }
        const result = checkResponse(op, res.status, value);
        if (!wait || !object(result.data) || result.data.estado !== "PENDING")
          return result as T;
        await sleep([2000, 5000, 10000][attempt] ?? 30000, undefined, {
          signal,
        });
      }
    } catch (e) {
      if (e instanceof PayCError) throw e;
      if (options.signal?.aborted)
        throw new PayCError("CANCELADO", "Operación cancelada.");
      if (wait && deadline.aborted)
        throw new PayCError("ESPERA", "Se agotó la espera del pago.");
      throw new PayCError(
        "TRANSPORTE",
        deadline.aborted
          ? "Tiempo de solicitud agotado."
          : "No se pudo completar la solicitud.",
      );
    }
  };
}
