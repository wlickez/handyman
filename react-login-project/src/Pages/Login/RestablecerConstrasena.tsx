import { FormEvent, useState } from "react";
import { RestablecerContrasenaDTO } from "../../Models/RestablerContrasenaDTO";
import { Link, useNavigate } from "react-router-dom";
import apiService from "../../Services/ApiFetchService";
import { ResponseDTO } from "../../Models/Response/ResponseDTO";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";

export default function RestablecerContrasena() {
    const dto = new RestablecerContrasenaDTO("", "", "");

    const [correo, setCorreo] = useState("");
    const token = sessionStorage.getItem("token");
    const [nuevaContrasena, setNuevaContrasena] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        apiService.post<ResponseDTO>("auth/restablecer-contrasena", { correo, nuevaContrasena, token })
            .then(data => {
                if (data.exito) {
                    console.log(data);
                    sessionStorage.setItem("token", JSON.stringify(data.datos));


                    //consultando departamentos y colocandolos en la session storga
                    const responseDeptos = apiService.get<ResponseDTO>("departamentos")
                        .then(data => {
                            if (data.exito) {
                                sessionStorage.setItem("departamentos", JSON.stringify(data.datos));
                                navigate("/home");
                            }
                        })
                        .catch(error => {
                            window.alert("Error al intentar cargar los departamentos: " + error.message);
                        });

                }
            })
            .catch(error => {
                window.alert("Error al iniciar sesión: " + error.message);
            })
    };


    return (
        <div>
            <Container fluid className="vh-100">
                <Row className="h-100 justify-content-center align-items-center">
               
                    <Col xs={12} sm={6} md={4} lg={3}>
                        <Card>
                            <Card.Body>
                                <h3>Restablecer contraseña</h3>

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Correo</Form.Label>
                                        <Form.Control
                                            value={correo}
                                            onChange={(event) => setCorreo(event.target.value)}

                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Contraseña</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={nuevaContrasena}
                                            onChange={(event) => setNuevaContrasena(event.target.value)}
                                        />
                                    </Form.Group>
                                    <Button type="submit" className="w-100">
                                        Ingresar
                                    </Button>

                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}