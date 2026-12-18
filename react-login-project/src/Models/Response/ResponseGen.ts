import UsuarioDTO from "../UsuarioDTO";

export class ResponseGen {
  exito: boolean;
  mensaje: string;
  datos: any[] | any;
  pages: number;

  constructor(
    exito: boolean,
    mensaje: string,
    datos: any[] | any,
    pages: number,
  ) {
    this.exito = exito;
    this.mensaje = mensaje;
    this.datos = datos;
    this.pages = pages;
  }
}
