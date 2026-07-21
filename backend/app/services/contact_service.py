from dependencies import SessionDep
from models.contact_model import ContactModel
from repositories.contact_repository import ContactRepository
from schemas.contact_schema import ContactCreate


class ContactService:
    def __init__(self, session: SessionDep) -> None:
        self.repository = ContactRepository(session)
    
    async def create_contact(self, contact_data: ContactCreate) -> ContactModel:
        return await self.repository.create(contact_data)
    
    async def get_contacts(self, email: str | None) -> list[ContactModel]:
        return await self.repository.get_contacts(email)