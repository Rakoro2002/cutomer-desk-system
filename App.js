import React, { useState } from "react";
import Navbar from "./components/Navbar";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";

import "./App.css";

function App() {
  const [tickets, setTickets] = useState([]);

  const handleAddTicket = (ticket) => {
    setTickets([...tickets, ticket]);
  };

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <TicketForm onAddTicket={handleAddTicket} />
        <TicketList tickets={tickets} />
      </div>
    </div>
  );
}

export default App;
