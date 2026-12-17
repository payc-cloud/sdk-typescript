export interface paths {
    "/api/generarLink": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Crear el link de pago
         * @description Crea la intención de pago y devuelve la URL a la que debés redirigir al pagador. Si ya existe un link
         *     sin pagar para el mismo `buy_order` + `session_id`, devuelve el mismo `uuid` con `status: Existent`
         *     (es seguro reintentar). Si esa orden ya se pagó, responde 200 con `{"error": "Orden pagada"}`.
         */
        post: operations["generarLink"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/obtenerEstado": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Confirmar el estado de un pago
         * @description Consulta autoritativa del estado. Obligatoria antes de dar un pedido por pagado. La respuesta tiene la misma
         *     estructura con cualquier medio de pago. Un pago pendiente o no autorizado también responde 200: evaluá
         *     `data.estado` y, si no es AUTHORIZED, el motivo en `detalle`.
         */
        post: operations["obtenerEstado"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/anular": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Anular un pago directamente en el banco
         * @description Como integrador (PST), la anulación va **directo al banco** (Transbank o Kushki) y la respuesta tiene la
         *     misma estructura para ambos. Transbank admite anulación total o parcial. **Kushki solo admite anulación total**
         *     (422 `Kushki solo admite anulación total por API.`). Solo podés anular links que creaste vos.
         *
         *     | HTTP | estado | Qué hacer |
         *     |---|---|---|
         *     | 200 | ANULADA | Listo: el pago queda REVERSED si fue total. |
         *     | 202 | PENDIENTE | Kushki confirma después (anulación del mismo día o reembolso de hasta 7 días hábiles). Consultá `estadoAnulacion`. |
         *     | 202 | EN_REVISION | No hubo respuesta del banco (por ejemplo, un timeout de Transbank). **No reintentes**: el banco pudo haber anulado; C-Pagos lo resuelve. Consultá `estadoAnulacion`. |
         *     | 409 | — | Ya hay una anulación en curso, o el pago ya fue anulado por completo; el cuerpo trae esa anulación. |
         *     | 422 | RECHAZADA | El banco no anuló; el motivo está en `error`. También para reglas de negocio (pago no autorizado, monto inválido, medio no soportado, pago en cuotas). |
         *     | 503 | — | No se pudo abrir la anulación; es seguro reintentar. |
         */
        post: operations["anularDirecto"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/estadoAnulacion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Consultar el estado de una anulación
         * @description Enviá `anulacion_id`. Devuelve la misma estructura que `/api/v3/anular`; `tipo_kushki` indica si Kushki la
         *     procesó como `VOID` (mismo día) o `REFUND`.
         */
        post: operations["estadoAnulacionDirecta"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/inscribirTarjeta": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Crear una inscripción de tarjeta
         * @description Crea una inscripción `PENDIENTE` y devuelve la `url` donde el pagador inscribe su tarjeta. Es idempotente por `referencia`: si ya existe una inscripción viva con esa referencia, devuelve esa misma. C-Pagos no programa cobros: tu sistema decide cuándo cobrar.
         *
         *     **Habilitación:** para cobros reales (fuera de modo staging) el colegio necesita un código de comercio de canal **One click**, que recibe los abonos; sin él responde `422`. En modo staging no hace falta.
         *             Solo ves y cobrás las inscripciones que creaste con tu token.
         */
        post: operations["inscribirTarjeta"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/obtenerInscripcion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Consultar una inscripción
         * @description Estados: `PENDIENTE` (el pagador no inscribió su tarjeta), `ACTIVA` (lista para cobrar), `RECHAZADA` (el adquirente la rechazó o el pagador la canceló; el motivo está en `motivo`) y `ELIMINADA`.
         */
        post: operations["obtenerInscripcion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/cobrarInscripcion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cobrar con una tarjeta inscrita
         * @description Cobro síncrono a una inscripción `ACTIVA`. Usá una `orden_compra` distinta por cobro: si repetís la misma con los mismos datos, recibís el resultado original y no se cobra de nuevo. Para reintentar un rechazo usá una `orden_compra` nueva. Si recibís `202 IN_REVIEW` no cobres con otra orden: consultá `obtenerCobro`.
         */
        post: operations["cobrarInscripcion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/obtenerCobro": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Consultar un cobro recurrente
         * @description Devuelve el mismo `data` que `cobrarInscripcion`. Si el cobro está en revisión, consulta al adquirente antes de responder.
         */
        post: operations["obtenerCobro"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/eliminarInscripcion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Eliminar una inscripción
         * @description Da de baja la tarjeta. Es idempotente: eliminar una inscripción ya eliminada también responde 200.
         */
        post: operations["eliminarInscripcion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/registrarPagoEpac": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Registrar un pago EPAC
         * @description Informa un cargo EPAC ya cobrado fuera de C-Pagos para incluirlo en la dispersión. Idempotente por `referencia` y colegio: si la referencia ya existe, responde 200 con el pago original y no lo registra de nuevo. Si repetís una `referencia` con otro monto o fecha, se devuelve el pago original y los datos nuevos se ignoran: para corregir un cargo, contactá a C-Pagos.
         */
        post: operations["registrarPagoEpac"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v3/obtenerPagoEpac": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Consultar un pago EPAC
         * @description Devuelve el mismo `data` que `registrarPagoEpac`. Buscá por `pago_id`, o por `referencia` junto con `colegium_id` o `commerce_code`.
         */
        post: operations["obtenerPagoEpac"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface webhooks {
    tokenizar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Webhook Tokenizar (fin de una inscripción de tarjeta)
         * @description Se envía cuando termina una inscripción, sea aprobada (`ACTIVA`) o rechazada o cancelada (`RECHAZADA`).
         *     Misma firma y mismos headers que el webhook de venta.
         */
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    /**
                     * @example {
                     *       "uuid": "0b6f2c1e-5d3a-4c8e-9a47-1f2e3d4c5b6a",
                     *       "referencia": "suscriptor-8841",
                     *       "estado": "ACTIVA",
                     *       "adquirente": "transbank",
                     *       "tarjeta": {
                     *         "ultimos4": "1234",
                     *         "marca": "Visa"
                     *       },
                     *       "motivo": null,
                     *       "web_hook_key": "4815162342108153"
                     *     }
                     */
                    "application/json": components["schemas"]["WebhookTokenizar"];
                };
            };
            responses: {
                /** @description Recibido. */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    cobroRechazado: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Webhook de cobro recurrente rechazado (Venta Tarjeta)
         * @description Se envía cuando un cobro de `cobrarInscripcion` es rechazado. El cobro autorizado usa el webhook `venta`.
         */
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    /**
                     * @example {
                     *       "uuid": "0b6f2c1e-5d3a-4c8e-9a47-1f2e3d4c5b6a",
                     *       "orden_compra": "10047",
                     *       "estado": "REJECTED",
                     *       "motivo": "Fondos insuficientes.",
                     *       "web_hook_key": "4815162342108154"
                     *     }
                     */
                    "application/json": components["schemas"]["WebhookCobroRechazado"];
                };
            };
            responses: {
                /** @description Recibido. */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        Error: {
            /** @description Mensaje de error. Su presencia indica que la operación falló, aunque el código HTTP sea 200. */
            error: string;
            data?: {
                [key: string]: unknown;
            };
        };
        LinkCreado: {
            /**
             * @description Created si es un link nuevo; Existent si ya existía uno sin pagar para ese buy_order + session_id.
             * @enum {string}
             */
            status: "Created" | "Existent";
            /**
             * Format: uri
             * @description URL a la que debés redirigir el navegador del pagador.
             */
            redirect: string;
            /** @description Identificador de la transacción. Persistilo junto a tu orden. */
            uuid: string;
        };
        /** @enum {string} */
        EstadoPago: "PENDING" | "AUTHORIZED" | "REJECTED" | "CANCELLED" | "FAILED" | "REVERSED" | "ERROR";
        /** @description Estado de un pago, con la misma estructura para cualquier medio de pago. Lo que el adquirente no informa va en null. */
        Pago: {
            /** @description uuid del link. Puede ser null en un webhook de una venta que no nació de un link de pago. */
            uuid: string | null;
            orden_compra: string;
            estado: components["schemas"]["EstadoPago"];
            /** @description Entero, en CLP. */
            monto: number;
            /** @constant */
            moneda: "CLP";
            /**
             * Format: date-time
             * @description Fecha y hora de la transacción en UTC (ISO 8601). null si todavía no hay pago.
             */
            fecha_transaccion: string | null;
            /** @description null si el pagador todavía no intentó pagar. */
            adquirente: null | {
                /** @enum {string} */
                codigo: "transbank" | "kushki" | "khipu";
                /** @description Identificador en el adquirente (token de Webpay, ticket de Kushki, payment_id de Khipu). */
                id_transaccion: string | null;
                codigo_autorizacion: string | null;
            };
            /** @description null si todavía no hay pago. */
            medio_pago: null | {
                /** @enum {string} */
                tipo: "tarjeta" | "transferencia";
                /** @enum {string|null} */
                billetera: "apple_pay" | null;
                /** @description null en transferencias. */
                tarjeta: null | {
                    /**
                     * @description Según cómo el adquirente clasifica el BIN de la tarjeta.
                     * @enum {string|null}
                     */
                    tipo: "credito" | "debito" | "prepago" | null;
                    marca: string | null;
                    ultimos4: string | null;
                    /** @description 0 si es en una sola cuota. */
                    cuotas: number | null;
                };
            };
        };
        RespuestaEstado: {
            data: components["schemas"]["Pago"];
            /** @description Motivo cuando el pago no está autorizado; null si lo está. */
            detalle: string | null;
        };
        AnulacionDirecta: {
            anulacion_id: number;
            uuid: string;
            /** @enum {string} */
            adquirente: "transbank" | "kushki";
            /** @enum {string} */
            estado: "ANULADA" | "PENDIENTE" | "EN_REVISION" | "RECHAZADA";
            /** @enum {string} */
            tipo: "total" | "parcial";
            /**
             * @description Cómo procesó Kushki la anulación. null para Transbank o mientras no se sepa.
             * @enum {string|null}
             */
            tipo_kushki: "VOID" | "REFUND" | null;
            /** @description Monto de la anulación, en CLP. */
            monto: number;
            /** Format: date-time */
            fecha: string;
            motivo: string | null;
        };
        RespuestaAnulacionDirecta: {
            data: components["schemas"]["AnulacionDirecta"];
            error: string | null;
        };
        Inscripcion: {
            uuid: string;
            referencia: string;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACTIVA" | "RECHAZADA" | "ELIMINADA";
            /**
             * Format: uri
             * @description Página donde el pagador inscribe su tarjeta.
             */
            url: string;
            /** @description Adquirente que procesa la tarjeta; null hasta que el pagador inicia la inscripción. */
            adquirente: string | null;
            /** @description null si la inscripción no está `ACTIVA`. */
            tarjeta: null | {
                ultimos4: string | null;
                marca: string | null;
            };
            /** @description Causa del rechazo cuando el estado es `RECHAZADA`. */
            motivo: string | null;
            /** Format: date-time */
            creada: string;
            /** Format: date-time */
            activada: string | null;
        };
        RespuestaInscripcion: {
            data: components["schemas"]["Inscripcion"] | null;
            error: string | null;
        };
        /** @description La misma estructura que `Pago`, más `motivo`. `estado` es `AUTHORIZED`, `REJECTED` o `IN_REVIEW`. */
        Cobro: components["schemas"]["Pago"] & {
            /** @enum {string} */
            estado?: "AUTHORIZED" | "REJECTED" | "IN_REVIEW";
            /** @description Causa cuando el cobro no está autorizado; null si lo está. */
            motivo: string | null;
        };
        RespuestaCobro: {
            data: components["schemas"]["Cobro"] | null;
            /** @description En un rechazo (422) trae el motivo; null si no hubo error. */
            error: string | null;
        };
        PagoEpac: {
            /** @example 566683 */
            pago_id: number;
            /** @example cargo-2026-11-0042 */
            referencia: string;
            /** @example 6385 */
            orden_compra: string;
            /** @example 710400 */
            monto: number;
            /**
             * Format: date
             * @example 2026-11-10
             */
            fecha_cargo: string;
            /**
             * Format: date
             * @description Día en que C-Pagos abona el pago al colegio.
             * @example 2026-11-12
             */
            fecha_dispersion: string;
            /**
             * @description `PENDIENTE`: el pago está registrado y la comisión se completa en las horas siguientes; no lo reenvíes.
             * @enum {string}
             */
            comision_estado: "CALCULADA" | "PENDIENTE";
        };
        RespuestaPagoEpac: {
            data: components["schemas"]["PagoEpac"] | null;
            error: string | null;
        };
        WebhookTokenizar: {
            uuid: string;
            referencia: string;
            /** @enum {string} */
            estado: "ACTIVA" | "RECHAZADA";
            adquirente: string | null;
            tarjeta: null | {
                ultimos4?: string | null;
                marca?: string | null;
            };
            motivo: string | null;
            web_hook_key: string;
        };
        WebhookCobroRechazado: {
            uuid: string;
            orden_compra: string;
            /** @constant */
            estado: "REJECTED";
            motivo: string | null;
            web_hook_key: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    generarLink: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /**
                     * @description Monto en CLP, entero sin decimales, puntos ni comas.
                     * @example 15000
                     */
                    amount: number;
                    /**
                     * @description Tu número de orden. Numérico, máximo 11 dígitos.
                     * @example 10045
                     */
                    buy_order: number;
                    /**
                     * @description Identificador del intento de pago. Junto a `buy_order` forma la clave de idempotencia.
                     * @example sess-10045-a1b2c3
                     */
                    session_id: string;
                    /**
                     * Format: uri
                     * @description URL absoluta y pública de tu sitio a la que vuelve el pagador.
                     * @example https://tutienda.cl/pago/retorno
                     */
                    returnUrl: string;
                    /**
                     * @description Opcional. `transferencia` lleva al pagador directo a Transferencia (Khipu). Cualquier otro valor
                     *     u omitido muestra la pantalla donde el pagador elige el medio de pago.
                     * @example transferencia
                     */
                    metodo_pago?: string;
                    /** @description Identificador Colegium del colegio. Enviá este campo **o** `commerce_code`. No se acepta solo en Servicios. */
                    colegium_id?: string;
                    /** @description Código de comercio del colegio, con o sin prefijo 5970. Enviá este campo **o** `colegium_id`. Obligatorio en Servicios. */
                    commerce_code?: string;
                    /** @description Recargo que absorbe el pagador (comisión dividida). */
                    comision_pagador?: number;
                    /** @description IVA del recargo del pagador. */
                    iva_pagador?: number;
                    /** @description Comisión que absorbe el comercio. */
                    comision_cliente?: number;
                    /** @description IVA de la comisión del comercio. */
                    iva_cliente?: number;
                    /** @description Monto que esperás recibir. Si no cuadra con el cálculo, C-Pagos registra una alerta. */
                    monto_dispersion?: number;
                    /**
                     * @description RUT del pagador, con o sin puntos y guion. Se valida el dígito verificador.
                     * @example 12.345.678-5
                     */
                    rut?: string;
                    /**
                     * @description Teléfono del pagador, en formato libre. Chileno de 9 dígitos, con o sin +56 o 0 adelante (9 1234 5678, +56 (0) 9 1234 5678), o celular de 8 dígitos sin el 9 (8765 4321); internacional con + o 00 y código de país (+54 11 1234 5678). Se ignoran el texto alrededor y los anexos; si vienen varios números se usa el primero válido.
                     * @example +56912345678
                     */
                    telefono?: string;
                    /**
                     * Format: email
                     * @description Email del pagador.
                     */
                    email?: string;
                    /** @description Nombre y apellido del pagador. */
                    nombre?: string;
                };
            };
        };
        responses: {
            /**
             * @description Link creado o existente. También responde 200 con la clave `error` si el App Token es inválido
             *     (`Acceso no autorizado`) o si la orden ya se pagó (`Orden pagada`). Servicios recibe el formato de
             *     `pagosWebPay`: `{"message": "Pago Creado", "data": {"url", "token", "uuid"}}`.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LinkCreado"] | components["schemas"]["Error"] | {
                        message: string;
                        data: {
                            url: string;
                            token: string;
                            uuid: string;
                        };
                    };
                };
            };
            /**
             * @description Parámetros inválidos: faltan requeridos (o se envió JSON), `buy_order` no numérico o de más de 11 dígitos,
             *     `amount` mal formateado, `rut`/`telefono`/`email`/`nombre` inválidos, no se envió ni `colegium_id` ni
             *     `commerce_code`, o el colegio no existe (`Colegio no encontrado.`).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Faltan parámetros requeridos."
                     *     }
                     */
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description El colegio existe pero no está asociado a tu integración. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    obtenerEstado: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /**
                     * @description El `uuid` devuelto por `/api/generarLink`.
                     * @example 68f3a2c9b1d4e5.12345678
                     */
                    uuid: string;
                };
            };
        };
        responses: {
            /** @description El link existe y tu token puede verlo, en cualquier estado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaEstado"];
                };
            };
            /** @description Falta `uuid`, o se envió JSON en vez de form-urlencoded. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Falta enviar uuid"
                     *     }
                     */
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Token inválido"
                     *     }
                     */
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description El `uuid` no existe o no pertenece a tu cuenta (misma respuesta en los dos casos). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Pago no encontrado"
                     *     }
                     */
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    anularDirecto: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description El `uuid` de un pago que creaste vos. */
                    uuid: string;
                    /** @description Monto a anular en CLP. Kushki solo admite el monto total. */
                    amount: number;
                };
            };
        };
        responses: {
            /** @description Anulación realizada (`ANULADA`). */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaAnulacionDirecta"];
                };
            };
            /** @description Anulación en curso (`PENDIENTE`) o sin respuesta del banco (`EN_REVISION`; no reintentes). */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaAnulacionDirecta"];
                };
            };
            /** @description Faltan `uuid` o `amount`, o el body llegó vacío o como JSON. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description El link no existe o no lo creaste vos. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Ya hay una anulación en curso o el pago ya fue anulado por completo. El cuerpo trae esa anulación en `data`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaAnulacionDirecta"];
                };
            };
            /**
             * @description `RECHAZADA` por el banco (el motivo viene en `error`) o regla de negocio: pago no autorizado, monto inválido,
             *     medio no soportado, Kushki con monto parcial, o pago en cuotas
             *     (`Pago en cuotas: solicitar la anulación por back-office.`).
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No se pudo abrir la anulación. Es seguro reintentar. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    estadoAnulacionDirecta: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Identificador devuelto por `/api/v3/anular`. */
                    anulacion_id: number;
                };
            };
        };
        responses: {
            /** @description Estado actual de la anulación. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaAnulacionDirecta"];
                };
            };
            /** @description Falta `anulacion_id`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La anulación no existe o no es de un link que creaste vos. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    inscribirTarjeta: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Tu identificador del suscriptor o del contrato (1 a 64 caracteres - letras, dígitos, `.`, `-` o `_`). */
                    referencia: string;
                    detalle?: string;
                    /**
                     * Format: email
                     * @description Email del pagador. Si lo enviás, se muestra fijo en la página de inscripción.
                     */
                    email?: string;
                    /**
                     * Format: uri
                     * @description URL `https` a la que se vuelve al pagador al terminar, con `?uuid=...&estado=...`.
                     */
                    url_retorno?: string;
                    /** @description Identificador Colegium del colegio. Uno de los dos, `colegium_id` o `commerce_code`, es obligatorio. El colegio debe estar asociado a tu integración. */
                    colegium_id?: string;
                    /** @description Código de comercio del colegio. Uno de los dos, `colegium_id` o `commerce_code`, es obligatorio. El colegio debe estar asociado a tu integración. */
                    commerce_code?: string;
                };
            };
        };
        responses: {
            /** @description Ya existía una inscripción viva con esa `referencia`; devuelve esa misma. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaInscripcion"];
                };
            };
            /** @description Inscripción creada en estado `PENDIENTE`. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaInscripcion"];
                };
            };
            /** @description Parámetro inválido. También si no indicaste el colegio con `colegium_id` o `commerce_code`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido (`Token inválido`). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description El colegio no existe o no está asociado a tu integración. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La `referencia` ya está en uso para ese colegio por otra integración. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `El colegio no tiene habilitados los cobros recurrentes.` (sin código de comercio One click, fuera de modo staging). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    obtenerInscripcion: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description `uuid` de la inscripción. */
                    uuid: string;
                };
            };
        };
        responses: {
            /** @description Inscripción. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaInscripcion"];
                };
            };
            /** @description Falta `uuid`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La inscripción no existe o no es de tu cuenta. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    cobrarInscripcion: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description `uuid` de la inscripción. */
                    uuid: string;
                    /** @description Entero de 1 a 18 dígitos, sin ceros a la izquierda. Distinto en cada cobro. */
                    orden_compra: number;
                    /** @description En CLP, sin decimales. */
                    monto: number;
                };
            };
        };
        responses: {
            /** @description Orden de compra repetida con los mismos datos y ya autorizada; devuelve el resultado original sin cobrar de nuevo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
            /** @description Cobro nuevo autorizado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
            /** @description `IN_REVIEW`: el adquirente no confirmó el resultado. No cobres con otra orden; consultá `obtenerCobro`. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
            /** @description Falta `uuid`, o `orden_compra` o `monto` inválidos. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La inscripción no existe o no es de tu cuenta. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `Cobro en curso.` o `La orden de compra ya fue usada con otros datos.` */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Cobro rechazado (`data.estado` `REJECTED`, motivo en `error`), o la inscripción no está activa, o `El colegio no tiene habilitados los cobros recurrentes.` (sin código One click, fuera de modo staging; la `orden_compra` no queda usada). En estos dos últimos casos `data` es null. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
        };
    };
    obtenerCobro: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description `uuid` de la inscripción. */
                    uuid: string;
                    /** @description La `orden_compra` con la que cobraste. */
                    orden_compra: number;
                };
            };
        };
        responses: {
            /** @description Cobro autorizado o rechazado; evaluá `data.estado`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
            /** @description Sigue en revisión (`IN_REVIEW`). */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaCobro"];
                };
            };
            /** @description Falta `uuid` o `orden_compra` es inválida. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La inscripción o el cobro no existen, o no son de tu cuenta. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    eliminarInscripcion: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description `uuid` de la inscripción. */
                    uuid: string;
                };
            };
        };
        responses: {
            /** @description Inscripción en estado `ELIMINADA`. Idempotente. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaInscripcion"];
                };
            };
            /** @description Falta `uuid`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La inscripción no existe o no es de tu cuenta. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    registrarPagoEpac: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Identificador Colegium del colegio. Enviá este campo o `commerce_code`; uno de los dos es obligatorio. El colegio debe estar asociado a tu integración. */
                    colegium_id?: string;
                    /** @description Código de comercio del colegio (alternativa a `colegium_id`). */
                    commerce_code?: string;
                    /** @description Identificador único del cargo en tu sistema. */
                    referencia: string;
                    /** @description En CLP, sin decimales. */
                    monto: number;
                    /**
                     * Format: date
                     * @description Fecha del cargo (`YYYY-MM-DD`). No puede ser futura.
                     */
                    fecha_cargo: string;
                    /** @description Opcional. Si no la enviás, C-Pagos genera una a partir de la `referencia`. */
                    orden_compra?: number;
                    nombre?: string;
                    /** Format: email */
                    email?: string;
                    "cargo[codigo_banco]"?: string;
                    /** @description C-Pagos guarda solo los últimos 4 dígitos. */
                    "cargo[cuenta]"?: string;
                    "cargo[numero_convenio]"?: string;
                    "cargo[numero_servicio]"?: string;
                };
            };
        };
        responses: {
            /** @description La `referencia` ya existía para el colegio; devuelve el pago original sin registrarlo de nuevo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaPagoEpac"];
                };
            };
            /** @description Pago registrado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaPagoEpac"];
                };
            };
            /** @description Parámetro inválido, o falta `colegium_id` / `commerce_code`. El detalle está en `error`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `Colegio no encontrado`: no existe o no está asociado a tu integración. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `La fecha de dispersión ya fue dispersada.` o `Hay otro registro en curso para esta referencia.` */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `El colegio no está habilitado para pagos EPAC.` (sin tasa EPAC configurada). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    obtenerPagoEpac: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    pago_id?: number;
                    referencia?: string;
                    /** @description Obligatorio (o `commerce_code`) cuando buscás por `referencia`. */
                    colegium_id?: string;
                    commerce_code?: string;
                };
            };
        };
        responses: {
            /** @description Pago encontrado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespuestaPagoEpac"];
                };
            };
            /** @description Falta `pago_id` o `referencia`, `pago_id` inválido, o falta el colegio al buscar por `referencia`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falta el Bearer o el App Token no es válido. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `Pago no encontrado`: no existe, no es EPAC o no es de un colegio asociado a tu integración. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
}
