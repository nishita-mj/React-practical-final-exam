import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies } from '../redux/movieSlice';
import { Container, Row, Col, Card, Form, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { searchResults, loading } = useSelector((state) => state.movies);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) {
        dispatch(searchMovies(query));
      }
    }, 500); 

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <Container className="my-5">
      <h2 className="mb-4">Search Movies</h2>
      <Form className="mb-4">
        <Form.Group controlId="searchQuery">
          <Form.Control
            type="text"
            placeholder="Type a movie name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="shadow-sm"
          />
        </Form.Group>
      </Form>


      <Row>
        {searchResults.length > 0 ? (
          searchResults.map((movie) => (
            <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="h-100 shadow-sm border-0 movie-card rounded-3">
                <Card.Img
                  variant="top"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
                />
                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className="h5 fw-bold mb-3">{movie.title}</Card.Title>
                  <Button 
                    as={Link} 
                    to={`/movie/${movie.id}`} 
                    variant="outline-info" 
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
          query && !loading && <p className="text-center">No results found for "{query}"</p>
        )}
      </Row>
    </Container>
  );
};

export default MovieSearch;
