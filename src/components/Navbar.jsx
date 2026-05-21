import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const Navigation = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Navbar expand="lg" sticky="top" className="navbar py-3 shadow-lg">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-info">
          MOVIE<span className="text-white">LAB</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto mx-5">
            <Nav.Link as={Link} to="/" className="text-white">Popular</Nav.Link>
            <Nav.Link as={Link} to="/search" className="text-white">Search</Nav.Link>
            <Nav.Link as={Link} to="/add-movie" className="text-white">Add Movie</Nav.Link>
            {isAuthenticated && (
              <Nav.Link as={Link} to="/profile" className="text-white">Profile</Nav.Link>
            )}
          </Nav>
          <Nav>
            {isAuthenticated ? (
              <>
                <Navbar.Text className="me-3" className="text-white">
                  Signed in as: {user.name}
                </Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={handleLogout} className='mx-5'>Sign Out</Button>
              </>
            ) : (
              <Button variant="primary" size="sm" as={Link} to="/login">Sign In</Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
