"""Support endpoints — users submit tickets, admin reads and responds."""

from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.core.database import get_db
from app.core.deps import get_current_user
from app.models.user import User
from app.models.support import SupportTicket, TicketStatus
from app.core.database import Base, engine

# Create table on startup if it doesn't exist
Base.metadata.create_all(bind=engine)

router = APIRouter()


# ── Schemas ───────────────────────────────────────────────────────────────────

class TicketCreate(BaseModel):
    subject: str
    body: str


class TicketReply(BaseModel):
    admin_reply: str
    status: Optional[str] = "resolved"


class TicketOut(BaseModel):
    id: int
    user_id: Optional[int]
    name: Optional[str]
    phone: Optional[str]
    role: Optional[str]
    subject: str
    body: str
    status: str
    admin_reply: Optional[str]
    created_at: datetime

    model_config = {"from_attributes": True}


# ── Endpoints ─────────────────────────────────────────────────────────────────

@router.post("/", response_model=TicketOut, status_code=status.HTTP_201_CREATED)
def create_ticket(
    payload: TicketCreate,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user),
):
    """Any authenticated user can submit a support ticket."""
    ticket = SupportTicket(
        user_id     = current_user.id   if current_user else None,
        name        = current_user.name if current_user else None,
        phone       = current_user.phone if current_user else None,
        role        = current_user.role.value if current_user else "unknown",
        subject     = payload.subject,
        body        = payload.body,
        status      = TicketStatus.open,
    )
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket


@router.get("/", response_model=List[TicketOut])
def list_tickets(
    status_filter: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List tickets — workers/customers see their own, admin phone sees all."""
    from app.api.v1.endpoints.auth import normalise_phone
    ADMIN_PHONE = normalise_phone("+93766827561")

    if current_user.phone == ADMIN_PHONE:
        q = db.query(SupportTicket)
        if status_filter:
            try:
                q = q.filter(SupportTicket.status == TicketStatus(status_filter))
            except ValueError:
                pass
        return q.order_by(SupportTicket.created_at.desc()).all()

    # Regular users see only their own tickets
    return (
        db.query(SupportTicket)
        .filter(SupportTicket.user_id == current_user.id)
        .order_by(SupportTicket.created_at.desc())
        .all()
    )


@router.patch("/{ticket_id}", response_model=TicketOut)
def update_ticket(
    ticket_id: int,
    payload: TicketReply,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Admin only — reply to and resolve/close a ticket."""
    from app.api.v1.endpoints.auth import normalise_phone
    ADMIN_PHONE = normalise_phone("+93766827561")

    if current_user.phone != ADMIN_PHONE:
        raise HTTPException(status_code=403, detail="Admin only")

    ticket = db.query(SupportTicket).filter(SupportTicket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    ticket.admin_reply = payload.admin_reply
    try:
        ticket.status = TicketStatus(payload.status)
    except ValueError:
        ticket.status = TicketStatus.resolved

    db.commit()
    db.refresh(ticket)
    return ticket
