import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

from schemas.email_schema import ContactEmailCreate, ContactEmailResponse

class ContactBase(BaseModel):
    first_name : str = Field(max_length=100)
    second_name : str | None = Field(default=None, max_length=100)
    first_surname : str = Field(max_length=100)
    second_surname : str | None = Field(default=None, max_length=100)

class ContactCreate(ContactBase):
    # A new contact can be created with an optional list of email payloads
    emails: list[ContactEmailCreate] = Field(default=[])

class ContactResponseUser(ContactBase):
    id: uuid.UUID
    emails: list[ContactEmailResponse] = Field(default=[])

    model_config = ConfigDict(from_attributes=True)

class ContactResponseAdmin(ContactResponseUser):
    created_at: datetime
    is_active: bool
    
    model_config = ConfigDict(from_attributes=True)
