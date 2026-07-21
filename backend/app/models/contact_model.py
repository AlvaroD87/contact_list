import uuid
from sqlalchemy import Column, String, DateTime, Boolean, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from database import Base


class ContactModel(Base):
    __tablename__ = "contacts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    first_name = Column(String(100), nullable=False)
    second_name = Column(String(100))
    first_surname = Column(String(100), nullable=False)
    second_surname = Column(String(100))
    created_at = Column(DateTime(timezone=True), nullable=False, server_default=func.now())
    is_active = Column(Boolean, nullable=False, default=True, server_default="true")

    # lazy="selectin" tells SQLAlchemy to fetch related emails cleanly in async contexts
    emails = relationship(
        "ContactEmailModel", 
        back_populates="contact", 
        cascade="all, delete-orphan",
        lazy="selectin" 
    )
