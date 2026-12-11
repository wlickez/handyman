export class CrearUsuarioDocumentoDto {
  fk_usuario: string;
  fk_tipo_documento: string;
  numero_documento?: string;
  fecha_vencimiento?: string; // YYYY-MM-DD
  
  constructor(fk_usuario: string, fk_tipo_documento: string, numero_documento?: string, fecha_vencimiento?: string) {
    this.fk_usuario = fk_usuario;
    this.fk_tipo_documento = fk_tipo_documento;
    this.numero_documento = numero_documento;
    this.fecha_vencimiento = fecha_vencimiento;
  }
}