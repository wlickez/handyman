import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiService from "../../Services/ApiFetchService";
import { ResponseDTO } from "../../Models/Response/ResponseDTO";
import { Card, Container, Row, Form, Button, Col } from "react-bootstrap";
import Popup from "../../Components/Popup";

export default function RecoverPassword() {
    const [correo, setCorreo] = useState("");

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const navigate = useNavigate();

    const handlePopupClose = () => {
        setPopupOpen(false);
        navigate("/");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        apiService.post<ResponseDTO>("auth/recuperar-contrasena", { correo: correo })
            .then(data => {
                if (data.exito) {
                    setPopupMessage(data.mensaje)
                    setPopupOpen(true)
                }
            })
            .catch(error => {
                setPopupMessage(error)
                setPopupOpen(true)
            })
    }

    return (
        <>
            <Popup
                show={popupOpen}
                title="Recuperación de contraseña"
                message={popupMessage}
                onClose={handlePopupClose}
            />
            <Container fluid className="vh-100">
                <Row className="h-100 justify-content-center align-items-center">
                    <Col xs={12} sm={6} md={4} lg={3}>
                        <Card>
                            <Card.Body>
                                <h3>Recuperar contraseña</h3>
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Correo</Form.Label>
                                        <Form.Control
                                            value={correo}
                                            onChange={(event) => setCorreo(event.target.value)}>

                                        </Form.Control>
                                    </Form.Group>
                                    <Button type="submit" className="w-100">
                                        Recuperar
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

