import { FormEvent, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "../../Services/ApiFetchService";
import { ResponseGen } from "../../Models/Response/ResponseGen";
import ButtonComponent from "../../Components/ButtonComponent";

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
                    <ButtonComponent
                        color="primary"
                        page="usuarios"
                        text="Habilitar/Deshabilitar"
                        id={id ?? ""}
                        navigation="details"
                        key={id ?? ""}
                        onClick={null}
                    />
                </Col>
                <Col></Col>
            </Row>
        </Container>
    );
}