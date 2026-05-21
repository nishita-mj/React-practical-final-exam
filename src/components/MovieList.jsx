import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularMovies } from '../redux/movieSlice';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchPopularMovies());
  }, [dispatch]);

  if (loading && movies.length === 0) return null;

  if (error && movies.length === 0) return (
    <Container className="mt-5">
      <Alert variant="danger">Error: {error}. Please check your API key.</Alert>
    </Container>
  );

  return (
    <Container className="my-5">
      <h2 className="mb-4">Popular Movies</h2>
      <Row>
        {movies.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm border-0 movie-card rounded-3">
              <Card.Img
                variant="top"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
              />
              <Card.Body className="d-flex flex-column p-4">
                <Card.Title className="h5 fw-bold mb-2">{movie.title}</Card.Title>
                <Card.Text className="text-secondary small">
                  {movie.release_date?.split('-')[0]}
                </Card.Text>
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
        ))}
      </Row>
    </Container>
  );
};

export default MovieList;
