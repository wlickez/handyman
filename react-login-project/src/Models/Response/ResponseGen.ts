import UsuarioDTO from "../UsuarioDTO";

export class ResponseGen {
    exito: boolean;
    mensaje: string;
    datos: any[];

    constructor(exito: boolean, mensaje: string, datos: any[])
    {
        this.exito = exito;
        this.mensaje = mensaje;
        this.datos= datos;
    }
}