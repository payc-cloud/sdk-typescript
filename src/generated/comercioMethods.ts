import type {operations} from './comercio.js'
import type {Operation,Input,WaitOptions,RequestOptions,Call} from '../client.js'
export const catalog: readonly Operation[] = [
  {
    "perfil": "comercio",
    "id": "generarLink",
    "path": "/api/generarLink",
    "verb": "POST",
    "command": "pagos crear-link",
    "group": "pagos",
    "method": "generarLink",
    "summary": "Crear el link de pago",
    "fields": {
      "amount": {
        "type": "integer",
        "minimum": 1
      },
      "buy_order": {
        "type": "integer",
        "maximum": 99999999999
      },
      "session_id": {
        "type": "string"
      },
      "returnUrl": {
        "type": "string",
        "format": "uri"
      },
      "metodo_pago": {
        "type": "string"
      },
      "commerce_code": {
        "type": "string"
      },
      "comision_pagador": {
        "type": "integer"
      },
      "iva_pagador": {
        "type": "integer"
      },
      "comision_cliente": {
        "type": "integer"
      },
      "iva_cliente": {
        "type": "integer"
      },
      "monto_dispersion": {
        "type": "integer"
      },
      "rut": {
        "type": "string"
      },
      "telefono": {
        "type": "string"
      },
      "email": {
        "type": "string",
        "format": "email",
        "maxLength": 100
      },
      "nombre": {
        "type": "string",
        "maxLength": 255
      }
    },
    "required": [
      "amount",
      "buy_order",
      "session_id",
      "returnUrl"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerEstado",
    "path": "/api/v3/obtenerEstado",
    "verb": "POST",
    "command": "pagos estado",
    "group": "pagos",
    "method": "obtenerEstado",
    "summary": "Confirmar el estado de un pago",
    "fields": {
      "uuid": {
        "type": "string"
      }
    },
    "required": [
      "uuid"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "solicitarAnulacion",
    "path": "/api/v3/anular",
    "verb": "POST",
    "command": "anulaciones solicitar",
    "group": "anulaciones",
    "method": "solicitar",
    "summary": "Solicitar la anulación de un pago",
    "confirm": "Solicitar anulación. Un token PST anula directamente en el banco.",
    "fields": {
      "uuid": {
        "type": "string"
      },
      "amount": {
        "type": "integer",
        "minimum": 1
      },
      "motivo": {
        "type": "string",
        "maxLength": 255
      }
    },
    "required": [
      "uuid",
      "amount"
    ],
    "json": false,
    "statuses": [
      202
    ]
  },
  {
    "perfil": "comercio",
    "id": "estadoSolicitudAnulacion",
    "path": "/api/v3/estadoAnulacion",
    "verb": "POST",
    "command": "anulaciones estado",
    "group": "anulaciones",
    "method": "estadoSolicitud",
    "summary": "Consultar el estado de una solicitud de anulación",
    "fields": {
      "solicitud_id": {
        "type": "integer"
      },
      "uuid": {
        "type": "string"
      }
    },
    "required": [],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "inscribirTarjeta",
    "path": "/api/v3/inscribirTarjeta",
    "verb": "POST",
    "command": "inscripciones crear",
    "group": "inscripciones",
    "method": "crear",
    "summary": "Crear una inscripción de tarjeta",
    "fields": {
      "referencia": {
        "type": "string",
        "pattern": "^[A-Za-z0-9._-]{1,64}$"
      },
      "detalle": {
        "type": "string",
        "maxLength": 255
      },
      "email": {
        "type": "string",
        "format": "email"
      },
      "url_retorno": {
        "type": "string",
        "format": "uri",
        "maxLength": 512
      }
    },
    "required": [
      "referencia"
    ],
    "json": false,
    "statuses": [
      200,
      201
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerInscripcion",
    "path": "/api/v3/obtenerInscripcion",
    "verb": "POST",
    "command": "inscripciones obtener",
    "group": "inscripciones",
    "method": "obtener",
    "summary": "Consultar una inscripción",
    "fields": {
      "uuid": {
        "type": "string"
      }
    },
    "required": [
      "uuid"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "cobrarInscripcion",
    "path": "/api/v3/cobrarInscripcion",
    "verb": "POST",
    "command": "cobros cobrar",
    "group": "cobros",
    "method": "cobrar",
    "summary": "Cobrar con una tarjeta inscrita",
    "confirm": "Cobrar la tarjeta inscrita.",
    "fields": {
      "uuid": {
        "type": "string"
      },
      "orden_compra": {
        "type": "integer",
        "minimum": 1,
        "maximum": 1000000000000000000
      },
      "monto": {
        "type": "integer",
        "minimum": 1,
        "maximum": 999999999
      }
    },
    "required": [
      "uuid",
      "orden_compra",
      "monto"
    ],
    "json": false,
    "statuses": [
      200,
      201,
      202
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerCobro",
    "path": "/api/v3/obtenerCobro",
    "verb": "POST",
    "command": "cobros obtener",
    "group": "cobros",
    "method": "obtener",
    "summary": "Consultar un cobro recurrente",
    "fields": {
      "uuid": {
        "type": "string"
      },
      "orden_compra": {
        "type": "integer"
      }
    },
    "required": [
      "uuid",
      "orden_compra"
    ],
    "json": false,
    "statuses": [
      200,
      202
    ]
  },
  {
    "perfil": "comercio",
    "id": "eliminarInscripcion",
    "path": "/api/v3/eliminarInscripcion",
    "verb": "POST",
    "command": "inscripciones eliminar",
    "group": "inscripciones",
    "method": "eliminar",
    "summary": "Eliminar una inscripción",
    "confirm": "Dar de baja la tarjeta.",
    "fields": {
      "uuid": {
        "type": "string"
      }
    },
    "required": [
      "uuid"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "actualizarDatosPago",
    "path": "/api/actualizarDatosPago",
    "verb": "POST",
    "command": "pagos actualizar",
    "group": "pagos",
    "method": "actualizarDatos",
    "summary": "Actualizar nombre y email del tarjetahabiente",
    "fields": {
      "uuid": {
        "type": "string"
      },
      "nombre": {
        "type": "string"
      },
      "email": {
        "type": "string",
        "format": "email"
      }
    },
    "required": [
      "uuid",
      "nombre"
    ],
    "json": true,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "listarPagos",
    "path": "/api/pagos/{page}",
    "verb": "GET",
    "command": "pagos listar",
    "group": "pagos",
    "method": "listar",
    "summary": "Pagos del comercio, paginados de a 15",
    "fields": {
      "page": {
        "type": "integer",
        "minimum": 1
      }
    },
    "required": [
      "page"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerPago",
    "path": "/api/pago/{buy_order}",
    "verb": "GET",
    "command": "pagos obtener",
    "group": "pagos",
    "method": "obtener",
    "summary": "Un pago por número de orden",
    "fields": {
      "buy_order": {
        "type": "integer"
      }
    },
    "required": [
      "buy_order"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "listarAnulaciones",
    "path": "/api/anulaciones/{page}",
    "verb": "GET",
    "command": "anulaciones listar",
    "group": "anulaciones",
    "method": "listar",
    "summary": "Anulaciones (movimientos con monto negativo), paginadas de a 15",
    "fields": {
      "page": {
        "type": "integer",
        "minimum": 1
      }
    },
    "required": [
      "page"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerAnulacion",
    "path": "/api/anulacion/{buy_order}",
    "verb": "GET",
    "command": "anulaciones obtener",
    "group": "anulaciones",
    "method": "obtener",
    "summary": "Una anulación por número de orden",
    "fields": {
      "buy_order": {
        "type": "integer"
      }
    },
    "required": [
      "buy_order"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "listarAbonos",
    "path": "/api/abonos",
    "verb": "GET",
    "command": "abonos listar",
    "group": "abonos",
    "method": "listar",
    "summary": "Dispersiones (depósitos) hacia tu cuenta bancaria",
    "fields": {},
    "required": [],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerAbono",
    "path": "/api/abono/{fecha}",
    "verb": "GET",
    "command": "abonos obtener",
    "group": "abonos",
    "method": "obtener",
    "summary": "Dispersión de una fecha",
    "fields": {
      "fecha": {
        "type": "string",
        "format": "date"
      }
    },
    "required": [
      "fecha"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "comercio",
    "id": "registrarPagoEpac",
    "path": "/api/v3/registrarPagoEpac",
    "verb": "POST",
    "command": "epac registrar",
    "group": "epac",
    "method": "registrar",
    "summary": "Registrar un pago EPAC",
    "confirm": "Registrar un cargo ya cobrado.",
    "fields": {
      "referencia": {
        "type": "string",
        "pattern": "^[A-Za-z0-9._-]{1,64}$"
      },
      "monto": {
        "type": "integer",
        "minimum": 1,
        "maximum": 999999999
      },
      "fecha_cargo": {
        "type": "string",
        "format": "date"
      },
      "orden_compra": {
        "type": "integer",
        "minimum": 1,
        "maximum": 1000000000000000000
      },
      "nombre": {
        "type": "string",
        "maxLength": 255
      },
      "email": {
        "type": "string",
        "format": "email"
      },
      "cargo[codigo_banco]": {
        "type": "string",
        "maxLength": 10
      },
      "cargo[cuenta]": {
        "type": "string",
        "pattern": "^[0-9]{1,30}$"
      },
      "cargo[numero_convenio]": {
        "type": "string",
        "maxLength": 30
      },
      "cargo[numero_servicio]": {
        "type": "string",
        "maxLength": 30
      }
    },
    "required": [
      "referencia",
      "monto",
      "fecha_cargo"
    ],
    "json": false,
    "statuses": [
      200,
      201
    ]
  },
  {
    "perfil": "comercio",
    "id": "obtenerPagoEpac",
    "path": "/api/v3/obtenerPagoEpac",
    "verb": "POST",
    "command": "epac obtener",
    "group": "epac",
    "method": "obtener",
    "summary": "Consultar un pago EPAC",
    "fields": {
      "pago_id": {
        "type": "integer",
        "minimum": 1
      },
      "referencia": {
        "type": "string"
      }
    },
    "required": [],
    "json": false,
    "statuses": [
      200
    ]
  }
]
export const methods=(call:Call)=>({pagos:{generarLink: (input: Input<operations['generarLink']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['generarLink']['responses'][200]['content']['application/json'],{error:string}>>("generarLink",input,options),
obtenerEstado: (input: Input<operations['obtenerEstado']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: WaitOptions) => call<Exclude<operations['obtenerEstado']['responses'][200]['content']['application/json'],{error:string}>>("obtenerEstado",input,options),
actualizarDatos: (input: Input<operations['actualizarDatosPago']['requestBody']['content']['application/json']>, options?: RequestOptions) => call<Exclude<operations['actualizarDatosPago']['responses'][200]['content']['application/json'],{error:string}>>("actualizarDatosPago",input,options),
listar: (input: Input<operations['listarPagos']['parameters']['path']>, options?: RequestOptions) => call<Exclude<operations['listarPagos']['responses'][200]['content']['application/json'],{error:string}>>("listarPagos",input,options),
obtener: (input: Input<operations['obtenerPago']['parameters']['path']>, options?: RequestOptions) => call<Exclude<operations['obtenerPago']['responses'][200]['content']['application/json'],{error:string}>>("obtenerPago",input,options)},
anulaciones:{solicitar: (input: Input<operations['solicitarAnulacion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['solicitarAnulacion']['responses'][202]['content']['application/json'],{error:string}>>("solicitarAnulacion",input,options),
estadoSolicitud: (input: Input<operations['estadoSolicitudAnulacion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['estadoSolicitudAnulacion']['responses'][200]['content']['application/json'],{error:string}>>("estadoSolicitudAnulacion",input,options),
listar: (input: Input<operations['listarAnulaciones']['parameters']['path']>, options?: RequestOptions) => call<Exclude<operations['listarAnulaciones']['responses'][200]['content']['application/json'],{error:string}>>("listarAnulaciones",input,options),
obtener: (input: Input<operations['obtenerAnulacion']['parameters']['path']>, options?: RequestOptions) => call<Exclude<operations['obtenerAnulacion']['responses'][200]['content']['application/json'],{error:string}>>("obtenerAnulacion",input,options)},
inscripciones:{crear: (input: Input<operations['inscribirTarjeta']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['inscribirTarjeta']['responses'][200|201]['content']['application/json'],{error:string}>>("inscribirTarjeta",input,options),
obtener: (input: Input<operations['obtenerInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerInscripcion']['responses'][200]['content']['application/json'],{error:string}>>("obtenerInscripcion",input,options),
eliminar: (input: Input<operations['eliminarInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['eliminarInscripcion']['responses'][200]['content']['application/json'],{error:string}>>("eliminarInscripcion",input,options)},
cobros:{cobrar: (input: Input<operations['cobrarInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['cobrarInscripcion']['responses'][200|201|202]['content']['application/json'],{error:string}>>("cobrarInscripcion",input,options),
obtener: (input: Input<operations['obtenerCobro']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerCobro']['responses'][200|202]['content']['application/json'],{error:string}>>("obtenerCobro",input,options)},
abonos:{listar: (input: Input<Record<string,never>> = {}, options?: RequestOptions) => call<Exclude<operations['listarAbonos']['responses'][200]['content']['application/json'],{error:string}>>("listarAbonos",input,options),
obtener: (input: Input<operations['obtenerAbono']['parameters']['path']>, options?: RequestOptions) => call<Exclude<operations['obtenerAbono']['responses'][200]['content']['application/json'],{error:string}>>("obtenerAbono",input,options)},
epac:{registrar: (input: Input<operations['registrarPagoEpac']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['registrarPagoEpac']['responses'][200|201]['content']['application/json'],{error:string}>>("registrarPagoEpac",input,options),
obtener: (input: Input<operations['obtenerPagoEpac']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerPagoEpac']['responses'][200]['content']['application/json'],{error:string}>>("obtenerPagoEpac",input,options)}})
