import { UUID } from "crypto";
import TipoDocumentoDTO from "./TipoDocumentoDTO";
import EstadoDTO from "./EstadoDTO";

export default class UsuarioDocumentoDTO {
  id_usuario_documento: UUID | string;
  numero_documento: string;
  fecha_vencimiento: string;
  observacion_revision: string;
  fk_usuario: UUID | string;
  fk_tipo_documento: UUID | string;
  fk_estado: UUID | string;
  fecha_creacion: string;
  fecha_actualizacion: string;
  tipo_documento: TipoDocumentoDTO | null;
  estado: EstadoDTO | null;

  constructor(
    id_usuario_documento: UUID | string,
    numero_documento: string,
    fecha_vencimiento: string,
    observacion_revision: string,
    fk_usuario: UUID | string,
    fk_tipo_documento: UUID | string,
    fk_estado: UUID | string,
    fecha_creacion: string,
    fecha_actualizacion: string,
    tipo_documento: TipoDocumentoDTO | null,
    estado: EstadoDTO | null,
  ) {
    this.id_usuario_documento = id_usuario_documento;
    this.numero_documento = numero_documento;
    this.fecha_vencimiento = fecha_vencimiento;
    this.observacion_revision = observacion_revision;
    this.fk_usuario = fk_usuario;
    this.fk_tipo_documento = fk_tipo_documento;
    this.fk_estado = fk_estado;
    this.fecha_creacion = fecha_creacion;
    this.fecha_actualizacion = fecha_actualizacion;
    this.tipo_documento = tipo_documento;
    this.estado = estado;
  }
}
