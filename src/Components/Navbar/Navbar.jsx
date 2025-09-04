import { useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router-dom';

export default function NavbarComponent() {

    const route = useNavigate()

    function handleLogout() {
        localStorage.removeItem('token')
        route("/login");
    }


    return (
        <>
            <Navbar expand="lg" className="bg-green-300">
                <Container>
                    <Navbar.Brand href="#home">Note App</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <button className='btn btn-danger' onClick={handleLogout} > <i class="fa-solid fa-arrow-right-from-bracket"></i> Sign out</button>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}
