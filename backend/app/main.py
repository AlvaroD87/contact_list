from fastapi import FastAPI
from scalar_fastapi import get_scalar_api_reference
from routers import contact_router, email_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Contact List APP")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact_router.router)
app.include_router(email_router.router)

@app.get("/")
def health_check():
    return {"status": "healthy"}

@app.get("/scalar", include_in_schema=False)
def get_scalar():
    return get_scalar_api_reference(
        openapi_url=app.openapi_url,
        title="Scalar API",
    )