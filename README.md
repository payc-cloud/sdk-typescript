# @payc/sdk

Cliente TypeScript para Node.js 22+ y la API PayC 3.2. Usar exclusivamente en el servidor. El comercio define si opera en staging o producción. Ambos usan el mismo host.

```sh
npm install @payc/sdk
```

```ts
import { PayC, PayCPst, PayCError } from '@payc/sdk'

const payc = new PayC({ perfil: 'comercio', token: process.env.PAYC_APP_TOKEN! })
const link = await payc.pagos.generarLink({
  buy_order: 10045, session_id: '10045-a', amount: 15000,
  returnUrl: 'https://tienda.example/retorno'
})
// Guardar link.uuid junto a la orden. Redirigir al pagador a link.redirect.
// Cuando vuelva, consultar con el UUID guardado.
const {data} = await payc.pagos.obtenerEstado(
  { uuid: link.uuid }, { esperar: true, timeoutMs: 60000 }
)
if (data.estado === 'AUTHORIZED') {
  // Verificar monto y orden antes de entregar una única vez.
}
```

Cada método acepta los campos de la API y opciones de solicitud con `signal` y `timeoutMs`. El cliente admite `fetch` inyectable. El límite predeterminado es 15 segundos o 60 con espera. Solo se repite la consulta de estado en PENDING, tras 2, 5, 10 y luego cada 30 segundos. Una consulta exitosa puede informar un rechazo.

- `pagos` ofrece `generarLink`, `obtenerEstado`, `actualizarDatos`, `listar` y `obtener`.
- `anulaciones` ofrece `solicitar`, `estadoSolicitud`, `listar` y `obtener`. Consultar por solicitud_id o uuid.
- `abonos` ofrece `listar()` y `obtener({fecha})`. Las listas paginadas de pagos y anulaciones reciben `{page: 1}` y el detalle recibe `{buy_order}`.
- `inscripciones` ofrece `crear`, `obtener` y `eliminar`. En `cobros` usar `cobrar` y `obtener`. Pasar orden_compra como cadena decimal para preservar hasta 18 dígitos.
- `epac` ofrece `registrar` y `obtener`. Usar campos como `'cargo[cuenta]'` con los corchetes.

Para integradores usar `new PayCPst({perfil:'pst', token:process.env.PAYC_PST_APP_TOKEN!})`. Incluye links, estado, inscripciones, cobros y EPAC. Identificar el colegio con colegium_id o commerce_code cuando corresponda. Servicios requiere commerce_code y devuelve message y data con url, token y uuid. En otros casos el link trae redirect y uuid.

**El token determina el efecto de la anulación.** Validar su perfil al configurarlo. Un token PST puede ejecutar una anulación bancaria directa incluso si se coloca por error en el cliente de comercio. PST usa `anulaciones.ejecutar({uuid,amount})` y `anulaciones.estado({anulacion_id})`. En EN_REVISION consultar sin repetir la operación.

Los errores lanzan `PayCError` con code, status HTTP cuando existe y data si la API proporciona detalles. Ante 409 recuperar la solicitud existente desde data. Evitar registrar respuestas completas. No se reintentan escrituras. Reutilizar la misma orden y sesión ante respuesta perdida al crear un link, una sesión nueva tras rechazo y la misma referencia al reintentar EPAC. Ante cobro IN_REVIEW consultar con uuid y orden_compra originales.

## Desarrollo

Ejecutá `npm ci` y `npm test` con Node.js 22 o superior. Las pruebas usan un servidor HTTP local. El directorio `src/generated` incluye los tipos y métodos generados para la API 3.2 de comercios e integradores PST.

## Licencia

[MIT](LICENSE) © 2026 PayC.
