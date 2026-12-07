
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import data from "../data/movies";
import { useState } from "react";

export default function MovieList({ myTickets, setMyTickets }) {
  const [movies, setMovies] = useState(data);

  const buyTicket = (id) => {
    const movie = movies.find((m) => m.id === id);

    if (!movie || movie.availableTickets <= 0) return;

    setMovies((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              availableTickets: m.availableTickets - 1,
              soldTickets: m.soldTickets + 1,
            }
          : m
      )
    );

    setMyTickets((prev) => {
      const existing = prev.find((m) => m.id === id);

      if (existing) {
        return prev.map((m) =>
          m.id === id
            ? { ...m, quantity: m.quantity + 1 }
            : m
        );
      }

      return [...prev, { ...movie, quantity: 1 }];
    });
  };

  return (
    <Container className="mt-4" id="movies">
      <Row>
        {movies.map((movie) => (
          <Col md={4} className="mb-3" key={movie.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={movie.image}
                alt={movie.name}
              />

              <Card.Body>
                <Card.Title>
                  Movie name: {movie.name}
                </Card.Title>

                <Card.Text>
                  Movie genre: {movie.genre}
                </Card.Text>

                <Card.Text>
                  Ticket price: {movie.price.toLocaleString("vi-VN")} VND
                </Card.Text>

                <Card.Text>
                  Available tickets: {movie.availableTickets}
                </Card.Text>

                <Card.Text>
                  Sold tickets: {movie.soldTickets}
                </Card.Text>

                <Card.Text>
                  Movie status:{" "}
                  {movie.availableTickets > 0 ? (
                    <span className="text-success fw-bold">
                      AVAILABLE
                    </span>
                  ) : (
                    <span className="text-danger fw-bold">
                      OUT OF STOCK
                    </span>
                  )}
                </Card.Text>

                <Button
                  variant="primary"
                  disabled={movie.availableTickets === 0}
                  onClick={() => buyTicket(movie.id)}
                >
                  Buy Ticket
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
