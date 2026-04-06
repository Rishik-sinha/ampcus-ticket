from datetime import date, datetime

from fastapi import HTTPException, status
from sqlalchemy import and_, func, select, update
from sqlalchemy.orm import Session

from app.models.ticket import Ticket
from app.models.user import User
from app.schemas.ticket import TicketUpdateStatusRequest
from app.services.ai_service import analyze_ticket


VALID_STATUS = {"OPEN", "IN_PROGRESS", "CLOSED"}


def _next_daily_sequence(db: Session, ticket_date: date) -> int:
    max_seq = db.scalar(select(func.max(Ticket.daily_sequence)).where(Ticket.ticket_date == ticket_date))
    return (max_seq or 0) + 1


def build_ticket_number(ticket: Ticket) -> str:
    return f"{ticket.ticket_date.strftime('%Y%m%d')}-{ticket.daily_sequence:04d}"


def create_ticket(db: Session, user: User, text: str) -> Ticket:
    analysis = analyze_ticket(text)
    today = date.today()
    ticket = Ticket(
        user_id=user.id,
        text=text,
        ticket_date=today,
        daily_sequence=_next_daily_sequence(db, today),
        category=analysis["category"],
        sentiment=analysis["sentiment"],
        priority=analysis["priority"],
        status="OPEN",
    )
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket


def claim_ticket(db: Session, ticket_id: int, agent: User) -> Ticket:
    stmt = (
        update(Ticket)
        .where(
            and_(
                Ticket.id == ticket_id,
                Ticket.status == "OPEN",
                Ticket.assigned_agent_id.is_(None),
            )
        )
        .values(
            assigned_agent_id=agent.id,
            assigned_at=datetime.utcnow(),
            status="IN_PROGRESS",
        )
    )
    result = db.execute(stmt)
    if result.rowcount == 0:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ticket is already claimed or not open",
        )

    db.commit()
    ticket = db.get(Ticket, ticket_id)
    return ticket


def update_ticket_status(db: Session, ticket: Ticket, actor: User, payload: TicketUpdateStatusRequest) -> Ticket:
    new_status = payload.status.upper()
    if new_status not in VALID_STATUS:
        raise HTTPException(status_code=400, detail="Invalid status")

    if actor.role == "agent":
        if ticket.assigned_agent_id != actor.id:
            raise HTTPException(status_code=403, detail="You can only update your assigned tickets")
        if new_status == "OPEN":
            raise HTTPException(status_code=400, detail="Agent cannot move ticket back to OPEN")

    if new_status == "CLOSED" and ticket.status != "IN_PROGRESS":
        raise HTTPException(status_code=400, detail="Ticket must be in progress before closing")

    ticket.status = new_status
    if new_status == "IN_PROGRESS" and ticket.assigned_at is None:
        ticket.assigned_at = datetime.utcnow()
    if new_status == "CLOSED":
        ticket.resolved_at = datetime.utcnow()

    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket
