import { UUID } from "crypto";
import UsuarioDocumentoDTO from "./UsuarioDocumentoDTO";
import EstadoDTO from "./EstadoDTO";

export default class UsuarioDTO {
  id_usuario: UUID | string;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  foto_perfil: string;
  correo_verificado: boolean;
  telefono_verificado: boolean;
  fk_estado: UUID | string;
  fecha_creacion: string;
  fecha_actualizacion: string;
  acepta_terminos: boolean;
  usuario_documento: UsuarioDocumentoDTO[];
  estado: EstadoDTO | null = null;

  constructor(
    id_usuario: UUID | string,
    nombres: string,
    apellidos: string,
    correo: string = "",
    telefono: string = "",
    foto_perfil: string = "",
    correo_verificado: boolean = false,
    telefono_verificado: boolean = false,
    fk_estado: UUID | string = "",
    fecha_creacion: string = "",
    fecha_actualizacion: string = "",
    acepta_terminos: boolean = false,
    usuario_documento: UsuarioDocumentoDTO[] = [],
    estado: EstadoDTO | null = null,
  ) {
    this.id_usuario = id_usuario;
    this.nombres = nombres;
    this.apellidos = apellidos;
    this.correo = correo;
    this.telefono = telefono;
    this.foto_perfil = foto_perfil;
    this.correo_verificado = correo_verificado;
    this.telefono_verificado = telefono_verificado;
    this.fk_estado = fk_estado;
    this.fecha_creacion = fecha_creacion;
    this.fecha_actualizacion = fecha_actualizacion;
    this.acepta_terminos = acepta_terminos;
    this.usuario_documento = usuario_documento;
    this.estado = estado;
  }
}
