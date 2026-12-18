import { useEffect, useState } from "react";
import Popup from "../../Components/Popup";
import UsuarioDTO from "../../Models/UsuarioDTO";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "../../Services/ApiFetchService";
import { ResponseGen } from "../../Models/Response/ResponseGen";
import { Form, Col, Row, Table } from "react-bootstrap";
import ButtonComponent from "../../Components/ButtonComponent";

export default function UserDetailPage() {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");
    const [usuario, setUsuario] = useState<UsuarioDTO | null>(null);

    const { id } = useParams<{ id: string }>();

    const navigate = useNavigate();

    const handlePopupClose = () => {
        setPopupOpen(false);
    };

    useEffect(() => {
        if (!id) {
            setPopupMessage("No se encontró data con el id");
            setPopupOpen(true);
            return;
        }

        apiService.get<ResponseGen>(`usuarios/ById?idUsuario=${encodeURIComponent(id)}`)
            .then((data) => {
                if (data.exito) {
                    setUsuario(data.datos as UsuarioDTO);
                    setPopupOpen(false);
                } else {
                    setPopupMessage(data.mensaje);
                    setPopupOpen(true);
                }
            })
            .catch(error => {
                setPopupMessage(error);
                setPopupOpen(true);
            })
    }, []);

    return (
        <div>
            <Popup
                show={popupOpen}
                title="Usuarios"
                message={popupMessage}
                onClose={handlePopupClose}
            />

            <h2 className="text-center">Detalle del Usuario</h2>

            {usuario && (
                <Form>
                    <Row>
                        <Col></Col>
                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>ID</Form.Label>
                                <Form.Control readOnly value={id} />
                            </Form.Group>


                            <Form.Group className="mb-3">
                                <Form.Label>Nombres</Form.Label>
                                <Form.Control readOnly value={usuario.nombres} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Apellidos</Form.Label>
                                <Form.Control readOnly value={usuario.apellidos} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Correo</Form.Label>
                                <Form.Control readOnly value={usuario.correo} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Teléfono</Form.Label>
                                <Form.Control readOnly value={usuario.telefono ?? false} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Acepta términos</Form.Label>
                                <Form.Check readOnly checked={usuario.acepta_terminos ?? false} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Acepta términos</Form.Label>
                                <Form.Control readOnly value={usuario.estado?.nombre} />
                            </Form.Group>
                        </Col>
                        <Col></Col>
                    </Row>

                    <div>
                        <h2>Documentos adjuntos al usuario</h2>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Fecha Vencimiento</th>
                                    <th>Estado</th>
                                    <th>Habilitar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    usuario.usuario_documento.map(
                                        (d, i) => (
                                            <tr key={d.fk_usuario}>
                                                <td>{d.tipo_documento?.nombre}</td>
                                                <td>{d.fecha_vencimiento}</td>
                                                <td>{d.tipo_documento?.fk_estado}</td>
                                                <td>
                                                    <ButtonComponent
                                                        color="primary"
                                                        page="documents"
                                                        text="Habilitar"
                                                        id={d.id_usuario_documento}
                                                        navigation="enable"
                                                        key={d.id_usuario_documento}
                                                        onClick={null}
                                                    />
                                                </td>
                                            </tr>

                                        )
                                    )
                                }
                            </tbody>
                        </Table>
                    </div>
                </Form>
            )}
        </div>
    );
}