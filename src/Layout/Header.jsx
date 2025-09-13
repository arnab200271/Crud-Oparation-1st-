import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Header = () => {
  
  return (
    
    <div>
      <Navbar expand="lg" className="bg-dark p-4">
        <Container>
          <Navbar.Brand className="text-light">React-Bootstrap</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="text-white">
                Home
              </Nav.Link>
             
              <Nav.Link as={Link} to="/login" className="text-white">
                Login
              </Nav.Link>
              
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
};

export default Header;
