import { FormEvent, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "../../Services/ApiFetchService";
import { ResponseGen } from "../../Models/Response/ResponseGen";

export default function InactiveUserDocumentPage() {

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();

        try {
            apiService
                .put<ResponseGen>("usuario-documentos/inactivar?idUsuarioDocumento=" + encodeURIComponent(id ?? ""), null)
                .then(data => {
                    if (data.exito) {
                        setPopupMessage(data.mensaje);
                        setPopupOpen(true);
                    }
                })
                .catch(error => {
                    setPopupMessage(error);
                    setPopupOpen(true);
                })

        } catch (error) {

        }
    }

    return (
        <Container fluid>
            <br></br>
            <Row>
                <Col></Col>
                <Col>
                    <Form onSubmit={handleSubmit}>
                        <Form.Control id={id} name={id} value={id} hidden>

                        </Form.Control>

                        <Form.Control></Form.Control>
                        <Button type="submit" className="w-100">Inactivar</Button>
                    </Form>
                </Col>
                <Col></Col>
            </Row>
        </Container>
    );
}