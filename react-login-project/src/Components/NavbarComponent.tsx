import { useState } from "react";
import { Navbar, Container, Button, Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

export default function NavbarComponent() {
    const n = useNavigate();

    const nombreUsuario = sessionStorage.getItem("nombreUsuario");

    return (
        <Navbar bg="dark" variant="dark">
            <Container>
                <Navbar.Brand>Handyman</Navbar.Brand>

                <Nav className="me-autod-flex align-items-center gap-3">
                    <Nav.Link as={Link} to="/home">
                        Inicio
                    </Nav.Link>
                </Nav>


                <Nav className="me-autod-flex align-items-center gap-3">
                    <Nav.Link as={Link} to="/documents">
                        Documentos
                    </Nav.Link>
                </Nav>

                <Nav className="me-auto">
                    <Nav.Link as={Link} to="/usuarios">
                        Usuarios
                    </Nav.Link>
                </Nav>


                {nombreUsuario &&
                    (<Nav.Link as={Link} to="/profile"
                        className=""
                        style={{ color: 'white' }}>Hola, {nombreUsuario}</Nav.Link>)}

                <Button
                    variant="link"
                    style={{ color: 'white' }}
                    onClick={() => {
                        sessionStorage.removeItem("token");
                        sessionStorage.removeItem("nombreUsuario");
                        n("/", { replace: true });
                    }}
                >
                    Salir
                </Button>
            </Container>
        </Navbar>
    );
}