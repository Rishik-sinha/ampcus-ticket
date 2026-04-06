from datetime import date, datetime

from pydantic import BaseModel


class TicketCreateRequest(BaseModel):
    text: str


class TicketUpdateStatusRequest(BaseModel):
    status: str


class TicketResponse(BaseModel):
    id: int
    ticket_date: date
    daily_sequence: int
    ticket_number: str = ""
    user_id: int
    assigned_agent_id: int | None
    text: str
    category: str
    sentiment: str
    priority: str
    status: str
    created_at: datetime
    assigned_at: datetime | None
    resolved_at: datetime | None

    class Config:
        from_attributes = True


class TicketSummaryResponse(BaseModel):
    id: int
    ticket_number: str
    status: str
    priority: str
    category: str
    assigned_agent_id: int | None
