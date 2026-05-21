import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, favorites } = useSelector((state) => state.auth);

  return (
    <Container className="my-5">
      <div className="bg-light p-5 rounded-lg mb-4">
        <h1>Welcome, {user?.name}!</h1>
        <p className="lead">Here are your favorite movies and preferences.</p>
      </div>

      <h2>My Watchlist / Favorites ({favorites.length})</h2>
      <Row className="mt-4">
        {favorites.length > 0 ? (
          favorites.map((movie) => (
            <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="h6">{movie.title}</Card.Title>
                  <Button 
                    as={Link} 
                    to={`/movie/${movie.id}`} 
                    variant="outline-primary" 
                    size="sm" 
                    className="mt-auto"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p className="text-muted">You haven't added any favorites yet. Go browse some <Link to="/">popular movies</Link>!</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default Profile;
