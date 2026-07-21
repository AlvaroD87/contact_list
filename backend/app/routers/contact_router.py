from typing import Annotated
from fastapi import APIRouter, Depends, Query, status

from schemas.contact_schema import ContactCreate, ContactResponseUser
from services.contact_service import ContactService

router = APIRouter(prefix="/contacts", tags=["Contacts"])

ServiceDep = Annotated[ContactService, Depends()]

@router.post("/create", response_model=ContactResponseUser, status_code=status.HTTP_201_CREATED)
async def create_contact(contact_data: ContactCreate, service: ServiceDep):
    return await service.create_contact(contact_data)

@router.get("/search", response_model=list[ContactResponseUser], status_code=status.HTTP_200_OK)
async def search_contacts(
    service: ServiceDep,
    email: str | None = Query(default=None, description="The partial or complete email string to search for")
):
    return await service.get_contacts(email)