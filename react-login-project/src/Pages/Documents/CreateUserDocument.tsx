import { SetStateAction, useEffect, useState } from "react";
import { Col, Container, Form, Row } from "react-bootstrap";
import OperationButtons from "../../Components/OperationButtonsComponent";
import UsuarioDTO from "../../Models/UsuarioDTO";
import apiService from "../../Services/ApiFetchService";
import { ResponseDTO } from "../../Models/Response/ResponseDTO";
import { TipoDocumentoDTO } from "../../Models/TipoDocumentoDTO";
import ResponseApi from "../../Models/ResponseApi";
import { ResponseGen } from "../../Models/Response/ResponseGen";

export default function CreateUserDocument() {
    const [fk_tipo_documento, setTipoDocumento] = useState("");
    const [fk_usuario, setUsuario] = useState("");
    const [numero_documento, setNumeroDocumento] = useState("");
    const [fecha_vencimiento, setFechaVencimiento] = useState("");
    const [tiposDocumentos, setTiposDocumentos] = useState<TipoDocumentoDTO[]>([]);

    useEffect(() => {
        apiService.get<ResponseGen>("tipos-documento")
            .then(data => {
                if (data.exito) {
                    setTiposDocumentos(data.datos.map((tipo: any) => new TipoDocumentoDTO(tipo.idTipoDocumento, tipo.nombre)));
                }
            })
            .catch(error => {
                window.alert("Error al intentar cargar los tipos de documentos: " + error.message);
            });
    }, []);

    return (
        <>
            <h2 className="text-center">Crear Documento de Usuario</h2>



            <Row>
                <Col></Col>
                <Col>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tipo Documento</Form.Label>
                            <Form.Select
                                value={fk_tipo_documento}
                                onChange={(e) => setTipoDocumento(e.target.value)}
                            >
                                <option value="">Seleccionar tipo</option>
                                {tiposDocumentos.map((tipo) => (
                                    <option key={tipo.idTipoDocumento}
                                    value={tipo.idTipoDocumento}>{tipo.nombre}</option>
                                    ))}
                            </Form.Select>

                            <Form.Label>Usuario</Form.Label>
                            <Form.Control
                                required
                                maxLength={50}
                                value={fk_usuario}
                                onChange={(event) => setUsuario(event.target.value)}
                            />

                            <Form.Label>Número Documento</Form.Label>
                            <Form.Control
                                required
                                maxLength={13}
                                type="numeric"
                                value={numero_documento}
                                onChange={(event) => setNumeroDocumento(event.target.value.replace(/[^0-9]/g, ''))}
                            />

                            <Form.Label>Fecha Vencimiento</Form.Label>
                            <Form.Control
                                required
                                type="date"
                                maxLength={50}
                                value={fecha_vencimiento}
                                onChange={(event) => setFechaVencimiento(event.target.value)}
                            />
                        </Form.Group>
                    </Form>
                </Col>
                <Col></Col>
            </Row>
        </>
    );
}