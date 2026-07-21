import uuid
from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from database import Base


class EmailLabelModel(Base):
    __tablename__ = "email_labels"

    id = Column(Integer, primary_key=True)
    name = Column(String(50), nullable=False, unique=True)

    # Relationship back to the email records using this label
    emails = relationship("ContactEmailModel", back_populates="label")


class ContactEmailModel(Base):
    __tablename__ = "contact_emails"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    contact_id = Column(UUID(as_uuid=True), ForeignKey("contacts.id", ondelete="CASCADE"), nullable=False)
    label_id = Column(ForeignKey("email_labels.id", ondelete="RESTRICT"), nullable=False)
    email = Column(String(255), nullable=False)
    created_at = Column(DateTime(timezone=True), nullable=False, server_default=func.now())

    # Relationships
    contact = relationship("ContactModel", back_populates="emails")
    label = relationship("EmailLabelModel", back_populates="emails", lazy="selectin")