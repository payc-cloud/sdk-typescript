import * as comercio from "./generated/comercioMethods.js";
import * as pst from "./generated/pstMethods.js";
import { transport, type Config } from "./client.js";
export {
  PayCError,
  validate,
  type Config,
  type Operation,
  type RequestOptions,
  type WaitOptions,
} from "./client.js";
export type {
  components as Comercio,
  operations as OperacionesComercio,
} from "./generated/comercio.js";
export type {
  components as PST,
  operations as OperacionesPST,
} from "./generated/pst.js";
export const operations = structuredClone([
  ...comercio.catalog,
  ...pst.catalog,
]);
export class PayC {
  readonly pagos;
  readonly anulaciones;
  readonly abonos;
  readonly inscripciones;
  readonly cobros;
  readonly epac;
  constructor(config: Config & { perfil: "comercio" }) {
    const api = comercio.methods(transport(config, comercio.catalog));
    this.pagos = api.pagos;
    this.anulaciones = api.anulaciones;
    this.abonos = api.abonos;
    this.inscripciones = api.inscripciones;
    this.cobros = api.cobros;
    this.epac = api.epac;
  }
}
export class PayCPst {
  readonly pagos;
  readonly anulaciones;
  readonly inscripciones;
  readonly cobros;
  readonly epac;
  constructor(config: Config & { perfil: "pst" }) {
    const api = pst.methods(transport(config, pst.catalog));
    this.pagos = api.pagos;
    this.anulaciones = api.anulaciones;
    this.inscripciones = api.inscripciones;
    this.cobros = api.cobros;
    this.epac = api.epac;
  }
}
