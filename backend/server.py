from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# Models
class ContactCreate(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    message: str

class ContactResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    message: str
    timestamp: str


def validate_email(email: str) -> bool:
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

def validate_phone(phone: str) -> bool:
    cleaned = re.sub(r'[\s\-\(\)\+]', '', phone)
    return len(cleaned) >= 7 and cleaned.isdigit()


@api_router.get("/")
async def root():
    return {"message": "Clinic API is running"}


@api_router.post("/contact", response_model=ContactResponse)
async def create_contact(data: ContactCreate):
    # Validate name
    if not data.name or len(data.name.strip()) < 2:
        raise HTTPException(status_code=400, detail="Name must be at least 2 characters")

    # Validate at least email or phone
    if not data.email and not data.phone:
        raise HTTPException(status_code=400, detail="Please provide either an email or phone number")

    if data.email and not validate_email(data.email):
        raise HTTPException(status_code=400, detail="Invalid email address")

    if data.phone and not validate_phone(data.phone):
        raise HTTPException(status_code=400, detail="Invalid phone number")

    # Validate message
    if not data.message or len(data.message.strip()) < 5:
        raise HTTPException(status_code=400, detail="Message must be at least 5 characters")

    contact_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()

    doc = {
        "id": contact_id,
        "name": data.name.strip(),
        "email": data.email.strip() if data.email else None,
        "phone": data.phone.strip() if data.phone else None,
        "message": data.message.strip(),
        "timestamp": now,
    }

    await db.contacts.insert_one(doc)

    return ContactResponse(
        id=contact_id,
        name=doc["name"],
        email=doc["email"],
        phone=doc["phone"],
        message=doc["message"],
        timestamp=now,
    )


@api_router.get("/contacts", response_model=List[ContactResponse])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    return contacts


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
