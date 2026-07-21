from datetime import datetime
import uuid
from pydantic import BaseModel, EmailStr, Field, ConfigDict

# ==========================================
# 1. EMAIL LABEL SCHEMAS
# ==========================================
class EmailLabelBase(BaseModel):
    name: str = Field(..., max_length=50, examples=["Work", "Personal", "Home"])

class EmailLabelCreate(EmailLabelBase):
    pass

class EmailLabelResponse(EmailLabelBase):
    id: int
    
    model_config = ConfigDict(from_attributes=True)


# ==========================================
# 2. CONTACT EMAIL SCHEMAS
# ==========================================
class ContactEmailBase(BaseModel):
    email: EmailStr = Field(..., max_length=255)

class ContactEmailCreate(ContactEmailBase):
    # When creating an email, the client just sends the ID of an existing label
    label_id: int

class ContactEmailResponse(ContactEmailBase):
    id: uuid.UUID
    created_at: datetime
    # Instead of just an ID, we return the nested label object details to the client
    label: EmailLabelResponse

    model_config = ConfigDict(from_attributes=True)