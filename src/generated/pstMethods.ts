import type {operations} from './pst.js'
import type {Operation,Input,WaitOptions,RequestOptions,Call} from '../client.js'
export const catalog: readonly Operation[] = [
  {
    "perfil": "pst",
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
      "colegium_id": {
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
    "perfil": "pst",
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
    "perfil": "pst",
    "id": "anularDirecto",
    "path": "/api/v3/anular",
    "verb": "POST",
    "command": "anulaciones ejecutar",
    "group": "anulaciones",
    "method": "ejecutar",
    "summary": "Anular un pago directamente en el banco",
    "confirm": "Anular directamente en el banco.",
    "fields": {
      "uuid": {
        "type": "string"
      },
      "amount": {
        "type": "integer",
        "minimum": 1
      }
    },
    "required": [
      "uuid",
      "amount"
    ],
    "json": false,
    "statuses": [
      200,
      202
    ]
  },
  {
    "perfil": "pst",
    "id": "estadoAnulacionDirecta",
    "path": "/api/v3/estadoAnulacion",
    "verb": "POST",
    "command": "anulaciones estado",
    "group": "anulaciones",
    "method": "estado",
    "summary": "Consultar el estado de una anulación",
    "fields": {
      "anulacion_id": {
        "type": "integer"
      }
    },
    "required": [
      "anulacion_id"
    ],
    "json": false,
    "statuses": [
      200
    ]
  },
  {
    "perfil": "pst",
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
      },
      "colegium_id": {
        "type": "string"
      },
      "commerce_code": {
        "type": "string"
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
    "perfil": "pst",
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
    "perfil": "pst",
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
    "perfil": "pst",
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
    "perfil": "pst",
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
    "perfil": "pst",
    "id": "registrarPagoEpac",
    "path": "/api/v3/registrarPagoEpac",
    "verb": "POST",
    "command": "epac registrar",
    "group": "epac",
    "method": "registrar",
    "summary": "Registrar un pago EPAC",
    "confirm": "Registrar un cargo ya cobrado.",
    "fields": {
      "colegium_id": {
        "type": "string"
      },
      "commerce_code": {
        "type": "string"
      },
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
    "perfil": "pst",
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
      },
      "colegium_id": {
        "type": "string"
      },
      "commerce_code": {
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
obtenerEstado: (input: Input<operations['obtenerEstado']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: WaitOptions) => call<Exclude<operations['obtenerEstado']['responses'][200]['content']['application/json'],{error:string}>>("obtenerEstado",input,options)},
anulaciones:{ejecutar: (input: Input<operations['anularDirecto']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['anularDirecto']['responses'][200|202]['content']['application/json'],{error:string}>>("anularDirecto",input,options),
estado: (input: Input<operations['estadoAnulacionDirecta']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['estadoAnulacionDirecta']['responses'][200]['content']['application/json'],{error:string}>>("estadoAnulacionDirecta",input,options)},
inscripciones:{crear: (input: Input<operations['inscribirTarjeta']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['inscribirTarjeta']['responses'][200|201]['content']['application/json'],{error:string}>>("inscribirTarjeta",input,options),
obtener: (input: Input<operations['obtenerInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerInscripcion']['responses'][200]['content']['application/json'],{error:string}>>("obtenerInscripcion",input,options),
eliminar: (input: Input<operations['eliminarInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['eliminarInscripcion']['responses'][200]['content']['application/json'],{error:string}>>("eliminarInscripcion",input,options)},
cobros:{cobrar: (input: Input<operations['cobrarInscripcion']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['cobrarInscripcion']['responses'][200|201|202]['content']['application/json'],{error:string}>>("cobrarInscripcion",input,options),
obtener: (input: Input<operations['obtenerCobro']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerCobro']['responses'][200|202]['content']['application/json'],{error:string}>>("obtenerCobro",input,options)},
epac:{registrar: (input: Input<operations['registrarPagoEpac']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['registrarPagoEpac']['responses'][200|201]['content']['application/json'],{error:string}>>("registrarPagoEpac",input,options),
obtener: (input: Input<operations['obtenerPagoEpac']['requestBody']['content']['application/x-www-form-urlencoded']>, options?: RequestOptions) => call<Exclude<operations['obtenerPagoEpac']['responses'][200]['content']['application/json'],{error:string}>>("obtenerPagoEpac",input,options)}})
