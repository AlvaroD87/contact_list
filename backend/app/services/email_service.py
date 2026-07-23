from fastapi import HTTPException, status
from dependencies import SessionDep
from models.email_model import EmailLabelModel
from repositories.email_repository import EmailLabelRepository
from schemas.email_schema import EmailLabelCreate


class EmailService:
    def __init__(self, session: SessionDep) -> None:
        self.repository = EmailLabelRepository(session)

    async def create_email_label(self, email_label_data: EmailLabelCreate) -> EmailLabelModel:
        existing_label = await self.repository.get_by_name(email_label_data.name)
        if existing_label:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Label already exist",
            )
        return await self.repository.create(email_label_data)
    
    async def get_email_labels(self) -> list[EmailLabelModel]:
        return await self.repository.get_all()