import { Button, Col, Container, Form, Pagination, Row, Spinner, Table } from "react-bootstrap";
import { FormEvent, SetStateAction, useEffect, useState } from "react";
import apiService from "../../Services/ApiFetchService";
import UsuarioDTO from "../../Models/UsuarioDTO";
import { ResponseGen } from "../../Models/Response/ResponseGen";
import Popup from "../../Components/Popup";
import OperationButtons from "../../Components/OperationButtonsComponent";
import ButtonComponent from "../../Components/ButtonComponent";

export default function UsersMainPage() {

    const [items, setItems] = useState<UsuarioDTO[]>([]);
    const [search, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [loading, setLoading] = useState(false);

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const handlePopupClose = () => {
        setPopupOpen(false);
    };

    const handleSearch = (e: SetStateAction<string>) => {
        setSearchTerm(e);
    };

    const loadUsers = (page: number, searchTerm: string = search, pageSizeValue: number = pageSize) => {
        setLoading(true);

        if (!search) {
            setLoading(false);
            return;
        }

        const query = new URLSearchParams({
            search: searchTerm.trim(),
            page: String(page),
            pageSize: String(pageSizeValue),
        });

        apiService.get<ResponseGen>(`usuarios?${query.toString()}`)
            .then(data => {
                if (!data.exito) {
                    setItems([]);
                    setPopupMessage(data.mensaje || "No fue posible cargar los usuarios.");
                    setPopupOpen(true);
                    return;
                }

                const responseData = data.datos;
                const rawItems = Array.isArray(responseData)
                    ? responseData
                    : responseData?.items
                    ?? responseData?.usuarios
                    ?? responseData?.data
                    ?? responseData?.result
                    ?? [];

                setItems(rawItems.map((user: any) =>
                    new UsuarioDTO(user.id_usuario, user.nombres, user.apellidos, user.correo, user.telefono)
                ));

                const reportedTotal = Array.isArray(responseData)
                    ? rawItems.length
                    : responseData?.total
                    ?? responseData?.totalItems
                    ?? responseData?.total_items
                    ?? rawItems.length;
                const reportedPages = data.pages;

                setCurrentPage(page);
                setTotalItems(reportedTotal);
                setTotalPages(Math.max(1, reportedPages));
            })
            .catch(error => {
                setItems([]);
                setPopupMessage(error instanceof Error ? error.message : "No fue posible cargar los usuarios.");
                setPopupOpen(true);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadUsers(1, "");
        // La carga inicial solo se ejecuta al montar la pagina.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        loadUsers(1, search);
    };

    const handlePageChange = (page: number) => {
        if (page !== currentPage && page >= 1 && page <= totalPages) {
            loadUsers(page);
        }
    };

    const handlePageSizeChange = (newPageSize: number) => {
        setPageSize(newPageSize);
        loadUsers(1, search, newPageSize);
    };

    const getVisiblePages = () => {
        const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
        const end = Math.min(totalPages, start + 4);

        return Array.from({ length: end - start + 1 }, (_, index) => start + index);
    };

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
                        <th>Crear Doc</th>
                        <th>Detalle</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        items.map((user, index) => (
                            <tr
                                key={String(user.id_usuario)}
                                className={index % 2 === 0 ? "table-light" : "table-secondary"}
                            >
                                <td key={user.id_usuario}>{user.id_usuario}</td>
                                <td>{user.nombres}</td>
                                <td>{user.apellidos}</td>
                                <td>{user.correo}</td>
                                <td>
                                    <OperationButtons
                                        id={user.id_usuario}
                                        page="usuarios"
                                        option="Editar" />
                                </td>
                                <td>
                                    {/* <OperationButtons
                                    id={user.idUsuario}
                                    page="documents"
                                    option={"new/" + user.idUsuario} /> */}
                                    <ButtonComponent
                                        id={user.id_usuario}
                                        page="documents"
                                        text="Nuevo"
                                        navigation="new"
                                        color="primary"
                                        key={user.id_usuario}
                                        isNavigate={true}

                                    />
                                </td>
                                <td>
                                    <ButtonComponent
                                        id={user.id_usuario}
                                        page="usuarios"
                                        text="Detalle"
                                        navigation="details"
                                        color="secondary"
                                        key={user.id_usuario}
                                        isNavigate={true}
                                    />
                                </td>

                            </tr>
                        ))
                    }
                </tbody>
            </Table>

            {loading && (
                <div className="d-flex justify-content-center my-3" aria-label="Cargando usuarios">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </Spinner>
                </div>
            )}

            {!loading && items.length === 0 && (
                <p className="text-center text-muted">No se encontraron usuarios.</p>
            )}

            {items.length > 0 && (
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-3">
                    <small className="text-muted mb-2 mb-md-0">
                        Página {currentPage} de {totalPages} - {totalItems} usuarios
                    </small>
                    <div className="d-flex align-items-center gap-2">
                        <Form.Select
                            aria-label="Tamaño de página"
                            size="sm"
                            style={{ width: "76px" }}
                            value={pageSize}
                            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                        >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </Form.Select>
                        <Pagination className="mb-0">
                            <Pagination.First
                                disabled={currentPage === 1}
                                onClick={() => handlePageChange(1)}
                            />
                            <Pagination.Prev
                                disabled={currentPage === 1}
                                onClick={() => handlePageChange(currentPage - 1)}
                            />
                            {getVisiblePages().map(page => (
                                <Pagination.Item
                                    key={page}
                                    active={page === currentPage}
                                    onClick={() => handlePageChange(page)}
                                >
                                    {page}
                                </Pagination.Item>
                            ))}
                            <Pagination.Next
                                disabled={currentPage === totalPages}
                                onClick={() => handlePageChange(currentPage + 1)}
                            />
                            <Pagination.Last
                                disabled={currentPage === totalPages}
                                onClick={() => handlePageChange(totalPages)}
                            />
                        </Pagination>
                    </div>
                </div>
            )}
        </div>
    );
}