from app.models.ticket import Ticket


def answer_ticket_question(ticket: Ticket, question: str) -> str:
    q = question.lower().strip()

    if "summarize" in q:
        preview = ticket.text[:90].replace("\n", " ")
        return f"Ticket summary: {preview}..."

    if "why" in q and "priority" in q:
        return (
            f"Priority is {ticket.priority} because category is {ticket.category} "
            f"and sentiment is {ticket.sentiment}."
        )

    if "status" in q:
        return f"Current status is {ticket.status}."

    return "Try: summarize, why priority, or current status."
