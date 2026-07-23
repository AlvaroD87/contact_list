from sqlalchemy.future import select
from dependencies import SessionDep
from models.email_model import EmailLabelModel
from schemas.email_schema import EmailLabelCreate


class EmailLabelRepository:
    def __init__(self, session: SessionDep):
        self.session = session

    async def create(self, email_label_data: EmailLabelCreate) -> EmailLabelModel:
        db_email_label = EmailLabelModel(**email_label_data.model_dump())

        self.session.add(db_email_label)
        await self.session.commit()
        await self.session.refresh(db_email_label)
        return db_email_label

    async def get_by_name(self, label_name: str) -> EmailLabelModel | None:
        query = select(EmailLabelModel).where(EmailLabelModel.name == label_name)
        result = await self.session.execute(query)

        return result.scalars().first()

    async def get_all(self) -> EmailLabelModel | None:
        query = select(EmailLabelModel)
        result = await self.session.execute(query)

        return result.scalars().all()