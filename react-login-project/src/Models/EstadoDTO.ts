import { UUID } from "crypto";

export default class EstadoDTO {
  id_estado: UUID | string;
  id_padre: UUID | string = "";
  nombre: string;
  descripcion: string;
  fecha_creacion: string = "";
  fecha_actualizacion: string = "";

  constructor(
    id_estado: UUID | string,
    id_padre: UUID | string = "",
    nombre: string,
    descripcion: string,
    fecha_creacion: string = "",
    fecha_actualizacion: string = "",
  ) {
    this.id_estado = id_estado;
    this.id_padre = id_padre;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.fecha_creacion = fecha_creacion;
    this.fecha_actualizacion = fecha_actualizacion;
  }
}
