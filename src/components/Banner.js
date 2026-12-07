import { Carousel, Container } from "react-bootstrap";

export default function Banner() {
  return (
    <Container>
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" height={400} src="banner1.jpg"></img>
          <Carousel.Caption>
            <h1>DISCOVER YOUR MOVIE</h1>
            <p>Enjoy the lastest movies and exciting experiences.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" height={400} src="banner2.jpg"></img>
          <Carousel.Caption>
            <h1>SPECIAL MOVIE TICKET</h1>
            <p>Get special offers when booking your favorite movie tickets.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" height={400} src="banner3.jpg"></img>
          <Carousel.Caption>
            <h1>BOOK YOUR TICKETS NOW</h1>
            <p>Choose your favorite movie and book your tickets today</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </Container>
  );
}
