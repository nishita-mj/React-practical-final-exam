import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCustomMovie } from '../redux/movieSlice';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';

const AddMovie = () => {
  const [formData, setFormData] = useState({
    title: '',
    release_date: '',
    overview: '',
    poster_path: '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {
      ...formData,
      id: Date.now(), // Generate a unique ID
      vote_average: 0,
    };
    dispatch(addCustomMovie(newMovie));
    navigate('/');
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg border-0 movie-card p-4">
            <Card.Body>
              <h2 className="text-white mb-4 fw-bold text-center">Add New Movie</h2>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-info small text-uppercase">Movie Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="Enter movie title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-info small text-uppercase">Release Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="release_date"
                    value={formData.release_date}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-info small text-uppercase">Poster URL (Optional)</Form.Label>
                  <Form.Control
                    type="url"
                    name="poster_path"
                    placeholder="https://..."
                    value={formData.poster_path}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-info small text-uppercase">Overview</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="overview"
                    placeholder="Brief description of the movie..."
                    value={formData.overview}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="info" type="submit" className="py-2 fw-bold">
                    Create Movie Entry
                  </Button>
                  <Button variant="outline-light" onClick={() => navigate(-1)} className="btn-sm border-0">
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddMovie;
