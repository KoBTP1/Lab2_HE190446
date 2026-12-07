import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";

export default function App() {
  const [myTickets, setMyTickets] = useState([]);

  const totalTickets = myTickets.reduce(
    (sum, ticket) => sum + ticket.quantity, 0
  );

  const totalPrice = myTickets.reduce(
    (sum, ticket) => sum + ticket.price * ticket.quantity, 0
  );

  return (
    <>
      <Header totalTickets={totalTickets} />

      <MovieList
        myTickets={myTickets}
        setMyTickets={setMyTickets}
      />

      <MyTickets
        myTickets={myTickets}
        totalPrice={totalPrice}
      />

      <Footer/>
    </>
  );
}