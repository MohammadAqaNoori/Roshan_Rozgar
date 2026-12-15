"""SupportTicket model — user-submitted support requests."""

import enum
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.core.database import Base


class TicketStatus(str, enum.Enum):
    open     = "open"
    resolved = "resolved"
    closed   = "closed"


class SupportTicket(Base):
    __tablename__ = "support_tickets"

    id         = Column(Integer, primary_key=True, autoincrement=True)
    user_id    = Column(Integer, ForeignKey("users.id"), nullable=True)  # nullable for anonymous
    name       = Column(String(255), nullable=True)
    phone      = Column(String(30),  nullable=True)
    role       = Column(String(20),  nullable=True)   # 'customer' | 'worker' | 'unknown'
    subject    = Column(String(500), nullable=False)
    body       = Column(Text,        nullable=False)
    status     = Column(Enum(TicketStatus), default=TicketStatus.open)
    admin_reply= Column(Text,        nullable=True)
    created_at = Column(DateTime,    default=datetime.utcnow)
    updated_at = Column(DateTime,    default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", backref="support_tickets", foreign_keys=[user_id])

    def __repr__(self):
        return f"<SupportTicket(id={self.id}, status={self.status}, subject={self.subject[:40]})>"
