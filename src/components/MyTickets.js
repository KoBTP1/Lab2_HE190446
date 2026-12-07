
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

export default function MyTickets({ myTickets, totalPrice }) {
  return (
    <Container className="mt-4 mb-5" id="my-tickets">
      <h3>MY TICKETS <FaTicketAlt /></h3>

      {myTickets.length === 0 ? (
        <p>You haven't purchased any tickets yet.</p>
      ) : (
        <>
          <Row>
            {myTickets.map((ticket) => (
              <Col md={4} className="mb-3" key={ticket.id}>
                <Card>
                  <Card.Body>
                    <Card.Title>{ticket.name}</Card.Title>
                    <Card.Text>
                      Quantity: {ticket.quantity}
                    </Card.Text>
                    <Card.Text>
                      Price: {ticket.price} VND
                    </Card.Text>
                    <Card.Text>
                      Subtotal: {(ticket.price * ticket.quantity)} VND
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <h4>
            Total: {totalPrice} VND
          </h4>
        </>
      )}
    </Container>
  );
}
