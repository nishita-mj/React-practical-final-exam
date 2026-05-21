import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, clearSelectedMovie } from '../redux/movieSlice';
import { toggleFavorite } from '../redux/authSlice';
import { Container, Row, Col, Badge, Button, Spinner, Alert, Image } from 'react-bootstrap';

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedMovie, movies, loading, error } = useSelector((state) => state.movies);
  const { isAuthenticated, favorites } = useSelector((state) => state.auth);

  const movie = selectedMovie || movies.find(m => m.id.toString() === id);

  const isFavorite = movie && favorites.some((m) => m.id === movie.id);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
    return () => {
      dispatch(clearSelectedMovie());
    };
  }, [id, dispatch]);

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    dispatch(toggleFavorite(movie));
  };

  if (loading && !movie) return null;

  if (error) return (
    <Container className="mt-5">
      <Alert variant="danger">Error: {error}</Alert>
      <Button onClick={() => navigate(-1)}>Back</Button>
    </Container>
  );

  if (!movie) return null;

  return (
    <Container className="my-5">
      <Button variant="outline-light" onClick={() => navigate(-1)} className="mb-4 btn-sm rounded-pill px-3">
        &larr; Back
      </Button>
      <Row className="gx-5">
        <Col lg={4} className="mb-4">
          <Image
            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
            alt={movie.title}
            fluid
            className="rounded-4 shadow-lg border border-secondary"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
          />
        </Col>
        <Col lg={8}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-3">
            <h1 className="display-4 fw-bold text-white mb-2">{movie.title}</h1>
            <Button
              variant={isFavorite ? "danger" : "outline-info"}
              className="rounded-pill px-4 py-2 mt-2 mt-md-0 d-flex align-items-center gap-2"
              onClick={handleFavoriteToggle}
            >
              {isFavorite ? "♥ Favorited" : "♡ Favorite"}
            </Button>
          </div>
          <p className="text-info fs-5 italic mb-4">{movie.tagline}</p>

          <div className="mb-4 d-flex flex-wrap gap-2">
            {movie.genres?.map(genre => (
              <Badge key={genre.id} bg="dark" className="border border-info text-info px-3 py-2">{genre.name}</Badge>
            ))}
          </div>

          <div className="mb-5 bg-darker p-4 rounded-4 border border-secondary bg-opacity-25">
            <h5 className="text-info text-uppercase small ls-wide mb-3">Overview</h5>
            <p className="lead" style={{ lineHeight: '1.8' }}>{movie.overview}</p>
          </div>

          <Row className="mb-5 py-3 border-top border-bottom border-secondary border-opacity-25">
            <Col xs={6} md={4} className="mb-3 mb-md-0">
              <span className="text-muted d-block small text-uppercase">Release Date</span>
              <span className="fs-5">{movie.release_date}</span>
            </Col>
            <Col xs={6} md={4} className="mb-3 mb-md-0">
              <span className="text-muted d-block small text-uppercase">Rating</span>
              <span className="fs-5 text-warning">⭐ {movie.vote_average?.toFixed(1)}/10</span>
            </Col>
            <Col xs={6} md={4}>
              <span className="text-muted d-block small text-uppercase">Runtime</span>
              <span className="fs-5">{movie.runtime} mins</span>
            </Col>
          </Row>

          <div>
            <h5 className="text-info text-uppercase small ls-wide mb-4">Top Cast</h5>
            <div className="d-flex flex-wrap gap-4">
              {movie.credits?.cast?.slice(0, 6).map(person => (
                <div key={person.id} className="text-center" style={{ width: '90px' }}>
                  <div className="position-relative mb-2 mx-auto" style={{ width: '70px', height: '70px' }}>
                    <Image
                      src={`https://image.tmdb.org/t/p/w200${person.profile_path}`}
                      roundedCircle
                      className="w-100 h-100 object-fit-cover border border-secondary shadow-sm"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=Cast'; }}
                    />
                  </div>
                  <p className="small mb-0 fw-bold">{person.name}</p>
                  <p className="text-muted" style={{ fontSize: '0.65rem' }}>{person.character}</p>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetails;
