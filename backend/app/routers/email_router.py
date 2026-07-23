from typing import Annotated
from fastapi import APIRouter, Depends, status

from schemas.email_schema import EmailLabelCreate, EmailLabelResponse
from services.email_service import EmailService


router = APIRouter(prefix="/emails", tags=["Emails"])

ServiceDep = Annotated[EmailService, Depends()]

@router.post("/label/create", response_model=EmailLabelResponse, status_code=status.HTTP_201_CREATED)
async def create_email_label(email_label_data: EmailLabelCreate, service: ServiceDep):
    return await service.create_email_label(email_label_data)

@router.get("/label/all", response_model=list[EmailLabelResponse], status_code=status.HTTP_200_OK)
async def get_all_email_labels(service: ServiceDep):
    return await service.get_email_labels()