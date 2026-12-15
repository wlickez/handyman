import { UUID } from "crypto";

export default class UsuarioDTO {
    idUsuario: UUID | string;
    nombres: string;
    apellidos: string;
    correo: string;
    dpi: string;


    constructor(idUsuario: UUID | string, nombres: string, apellidos: string, correo: string, dpi: string) {
        this.idUsuario = idUsuario;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.correo = correo;
        this.dpi = dpi;
    }
}