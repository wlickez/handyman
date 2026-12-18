import { UUID } from "crypto";

export default class TipoDocumentoDTO {
    id_tipo_documento: UUID | string;
    nombre: string;
    descripcion: string;
    personal: boolean;
    fk_estado: UUID | null;
    fecha_creacion: string;
    fecha_actualizacion: string;

    constructor(
        id_tipo_documento: UUID | string,
        nombre: string,
        descripcion: string = "",
        personal: boolean = false,
        fk_estado: UUID | null,
        fecha_creacion: string = "",
        fecha_actualizacion: string = "",
    ) {
        this.id_tipo_documento = id_tipo_documento;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.personal = personal;
        this.fk_estado = fk_estado;
        this.fecha_creacion = fecha_creacion;
        this.fecha_actualizacion = fecha_actualizacion;
    }
}
