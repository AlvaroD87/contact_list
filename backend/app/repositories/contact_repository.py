from uuid import UUID

from sqlalchemy.future import select
from dependencies import SessionDep
from models.contact_model import ContactModel
from models.email_model import ContactEmailModel
from schemas.contact_schema import ContactCreate


class ContactRepository:
    def __init__(self, session: SessionDep):
        self.session = session
    
    async def get_by_id(self, contact_id: UUID) -> ContactModel | None:
        query = select(ContactModel).where(ContactModel.id == contact_id)
        result = await self.session.execute(query)
        return result.scalars().first()
    
    async def get_by_email(self, email: str) -> ContactModel | None:
        """
        Fetch a contact by searching for an exact match in their associated emails.
        
        Because we set lazy="selectin" on the relationship in the model, 
        SQLAlchemy automatically handles fetching the nested email and label arrays 
        asynchronously without extra join code here.
        """
        # 1. Create a query targeting the ContactModel, filtering through the joined relationship table
        query = (
            select(ContactModel)
            .join(ContactEmailModel)
            .where(ContactEmailModel.email.ilike(f"%{email}%"))
        )
        
        # 2. Execute the query asynchronously
        result = await self.session.execute(query)
        
        # 3. Extract the unique scalar result (or None if not found)
        return result.unique().scalars().all()


    async def create(self, contact_data: ContactCreate) -> ContactModel:
        """Inserts a new contact record (Async version)."""
        # Exclude the nested email list array when initializing the main model
        contact_dict = contact_data.model_dump(exclude={"emails"})
        db_contact = ContactModel(**contact_dict)
        
        # Handle the associated emails array explicitly if provided
        if contact_data.emails:
            db_contact.emails = [
                ContactEmailModel(**email.model_dump()) 
                for email in contact_data.emails
            ]
            
        self.session.add(db_contact)
        await self.session.commit()
        await self.session.refresh(db_contact)
        return db_contact
    
    
    async def get_contacts(self, email: str | None = None) -> list[ContactModel]:
            """
            Retrieves all contacts. If an email is provided, filters contacts whose emails match the partial string.
            """
            query = select(ContactModel)
            if email is not None:
                query = (
                    query
                    .join(ContactEmailModel)
                    .where(ContactEmailModel.email.ilike(f"%{email}%"))
                )
            result = await self.session.execute(query)
            return result.unique().scalars().all()
   