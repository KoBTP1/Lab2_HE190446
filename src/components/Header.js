import { Nav, Navbar, Container } from "react-bootstrap";
import {FaFilm} from "react-icons/fa"

export default function Header({totalTickets}) {
  return (
    <Navbar expand="lg">
      <Container>
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link href="#">CINEMA TICKET: <FaFilm/> Le Quang Tung CINEMA</Nav.Link>
            <Nav.Link href="#">Home: Movies Now Showing Coming Soon My Tickets: My Ticket({totalTickets})</Nav.Link>
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

