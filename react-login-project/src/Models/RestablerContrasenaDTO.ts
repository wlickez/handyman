import { RecuperarContrasenaDTO } from "./RecuperarContrasenaDTO";
export class RestablecerContrasenaDTO extends RecuperarContrasenaDTO
{
    token: string;
    nuevaContrasena: string;

    constructor(token: string, nuevaContrasena: string, correo: string){
        super(correo);
        this.token = token;
        this.nuevaContrasena = nuevaContrasena;
    }
}