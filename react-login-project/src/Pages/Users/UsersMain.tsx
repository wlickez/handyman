import { Button, Col, Container, Form, Row, Table } from "react-bootstrap";
import { FormEvent, SetStateAction, useState } from "react";
import apiService from "../../Services/ApiFetchService";
import UsuarioDTO from "../../Models/UsuarioDTO";
import { ResponseGen } from "../../Models/Response/ResponseGen";
import Popup from "../../Components/Popup";
import OperationButtons from "../../Components/OperationButtonsComponent";
import ButtonComponent from "../../Components/ButtonComponent";

export default function UsersMain() {

    const [items, setItems] = useState<UsuarioDTO[]>([]);
    const [search, setSearchTerm] = useState("");

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const handlePopupClose = () => {
        setPopupOpen(false);
    };

    const handleSearch = (e: SetStateAction<string>) => {
        setSearchTerm(e);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            apiService.get<ResponseGen>("usuarios?search=" + search)
                .then(data => {
                    console.log("Data fetched:", data);
                    if (data.exito && data.datos.length > 0) {
                        setItems(data.datos.map((user: any) => new UsuarioDTO(user.id_usuario, user.nombres, user.apellidos, user.correo, user.telefono)));
                    } else {
                        setItems([]);
                    }
                })
                .catch(error => console.error(error));
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div>
            <Popup
                show={popupOpen}
                title="Usuarios"
                message={popupMessage}
                onClose={handlePopupClose}
            />

            <h2 className="text-center">Usuarios</h2>
            <Container className="fluid">
                <Form onSubmit={handleSubmit}>
                    <Row className="d-flex align-items-start">

                        
                        <Col>
                            <Form.Control
                                placeholder="Buscar por correo, nombre o apellido"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}>

                            </Form.Control>
                        </Col>
                        <Col>
                            <Button type="submit" className="w-100">Buscar</Button>
                        </Col>


                        <Form.Group className="in-line">


                            <br></br>
                        </Form.Group>

                    </Row>
                </Form>
            </Container>
            <Table bordered hover responsive className="mt-3">
                <thead>
                    <tr>
                        <th>Id Usuario</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Correo</th>
                        <th>Editar</th>
                        <th>Crear</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        items.map((user, index) => (
                            <tr
                                //key={user.idUsuario}
                                className={index % 2 === 0 ? "table-light" : "table-secondary"}
                            >
                                <td key={user.idUsuario}>{user.idUsuario}</td>
                                <td>{user.nombres}</td>
                                <td>{user.apellidos}</td>
                                <td>{user.correo}</td>
                                <td>
                                    <OperationButtons
                                        id={user.idUsuario}
                                        page="usuarios"
                                        option="Editar" />
                                </td>
                                <td>
                                    {/* <OperationButtons
                                    id={user.idUsuario}
                                    page="documents"
                                    option={"new/" + user.idUsuario} /> */}
                                    <ButtonComponent
                                        id={user.idUsuario}
                                        page="documents"
                                        text="Nuevo Documento"
                                        navigation="new"
                                        color="primary"
                                        key={user.idUsuario}

                                    />
                                </td>

                            </tr>
                        ))
                    }
                </tbody>
            </Table>
        </div>
    );
}