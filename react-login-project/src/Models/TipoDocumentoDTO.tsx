export class TipoDocumentoDTO {
    idTipoDocumento: string;
    nombre: string;

    constructor(idTipoDocumento: string, nombre: string) {
        this.idTipoDocumento = idTipoDocumento;
        this.nombre = nombre;
    }
}