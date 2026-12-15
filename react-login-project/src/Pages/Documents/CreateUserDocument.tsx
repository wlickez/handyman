import { FormEvent, useEffect, useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import apiService from "../../Services/ApiFetchService";
import { TipoDocumentoDTO } from "../../Models/TipoDocumentoDTO";
import { ResponseGen } from "../../Models/Response/ResponseGen";
import { useNavigate, useParams } from "react-router-dom";
import { CrearUsuarioDocumentoDto } from "../../Models/Response/CrearUsuarioDocumentoDTO";
import Popup from "../../Components/Popup";

export default function CreateUserDocument() {
    const [fk_tipo_documento, setTipoDocumento] = useState("");
    const [fk_usuario, setUsuario] = useState("");
    const [numero_documento, setNumeroDocumento] = useState("");
    const [fecha_vencimiento, setFechaVencimiento] = useState("");
    const [tiposDocumentos, setTiposDocumentos] = useState<TipoDocumentoDTO[]>([]);

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const { id } = useParams<{ id: string }>();

    const navigate = useNavigate();

    const handlePopupClose = () => {
        setPopupOpen(false);
        navigate("/usuarios");
    }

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

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            apiService.post<ResponseGen>("usuarios-documentos", new CrearUsuarioDocumentoDto(id ?? "", fk_tipo_documento, numero_documento, fecha_vencimiento))
                .then(data => {
                    console.log("Documento agregado correctamente");
                    if (data.exito) {
                        setPopupMessage(data.mensaje);
                        setPopupOpen(true);
                    }
                })
                .catch(error => {
                    window.alert("Error al intentar crear");
                });
        } catch (error) {
            window.alert(error);
        }
    }

    return (
        <>
            <Popup
                            show={popupOpen}
                            title="Correcto"
                            message={popupMessage}
                            onClose={handlePopupClose}
                        />
            <h2 className="text-center">Crear Documento de Usuario</h2>
            <Row>
                <Col></Col>
                <Col>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Tipo Documento</Form.Label>
                            <Form.Select
                                name="fk_tipo_documento"
                                id="fk_tipo_documento"
                                value={fk_tipo_documento}
                                onChange={(e) => setTipoDocumento(e.target.value)}
                            >
                                <option value="">Seleccionar tipo</option>
                                {tiposDocumentos.map((tipo) => (
                                    <option key={tipo.idTipoDocumento}
                                        value={tipo.idTipoDocumento}>{tipo.nombre}</option>
                                ))}
                            </Form.Select>

                            <Form.Label hidden={true}>Usuario</Form.Label>
                            <Form.Control
                                name="fk_usuario"
                                id="fk_usuario"
                                required
                                maxLength={50}
                                hidden={true}
                                value={id}
                                onChange={(event) => setUsuario(event.target.value)}
                            />

                            <Form.Label>Número Documento</Form.Label>
                            <Form.Control
                                required
                                name="numero_documento"
                                id="numero_documento"
                                maxLength={13}
                                type="numeric"
                                value={numero_documento}
                                onChange={(event) => setNumeroDocumento(event.target.value.replace(/[^0-9]/g, ''))}
                            />

                            <Form.Label>Fecha Vencimiento</Form.Label>
                            <Form.Control
                                name="fecha_vencimiento"
                                id="fecha_vencimiento"
                                required
                                type="date"
                                maxLength={50}
                                value={fecha_vencimiento}
                                onChange={(event) => setFechaVencimiento(event.target.value)}
                            />
                        </Form.Group>

                        <Button type="submit" className="w-100">Guardar</Button>
                    </Form>
                </Col>
                <Col></Col>
            </Row>
        </>
    );
}