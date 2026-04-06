import { useEffect, useState } from "react";

import api from "../api/client";
import ChatbotPanel from "../components/ChatbotPanel";
import Shell from "../components/Shell";
import TicketCard from "../components/TicketCard";

export default function AgentDashboard() {
  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    const { data } = await api.get("/tickets");
    setTickets(data);
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const claimTicket = async (id) => {
    await api.post(`/tickets/${id}/claim`);
    loadTickets();
  };

  const updateStatus = async (id, status) => {
    await api.patch(`/tickets/${id}/status`, { status });
    loadTickets();
  };

  return (
    <Shell title="Agent Work Queue">
      <section className="stack">
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            actions={[
              ticket.status === "OPEN" ? (
                <button key="claim" onClick={() => claimTicket(ticket.id)}>
                  Claim Ticket
                </button>
              ) : null,
              ticket.status === "IN_PROGRESS" ? (
                <button key="close" onClick={() => updateStatus(ticket.id, "CLOSED")}>
                  Mark Closed
                </button>
              ) : null,
              <ChatbotPanel key={`bot-${ticket.id}`} ticketId={ticket.id} />,
            ]}
          />
        ))}
      </section>
    </Shell>
  );
}
