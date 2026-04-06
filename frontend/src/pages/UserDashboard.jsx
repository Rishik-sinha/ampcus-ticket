import { useEffect, useState } from "react";

import api from "../api/client";
import ChatbotPanel from "../components/ChatbotPanel";
import Shell from "../components/Shell";
import TicketCard from "../components/TicketCard";

export default function UserDashboard() {
  const [text, setText] = useState("");
  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    const { data } = await api.get("/tickets");
    setTickets(data);
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const createTicket = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await api.post("/tickets", { text });
    setText("");
    loadTickets();
  };

  return (
    <Shell title="My Support Tickets">
      <section className="panel">
        <form onSubmit={createTicket}>
          <textarea
            placeholder="Describe your issue in detail"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
          />
          <button type="submit">Submit Ticket</button>
        </form>
      </section>
      <section className="stack">
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            actions={[<ChatbotPanel key={`bot-${ticket.id}`} ticketId={ticket.id} />]}
          />
        ))}
      </section>
    </Shell>
  );
}
