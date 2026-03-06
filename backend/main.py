from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import SessionLocal, Photo, engine, Base
from pydantic import BaseModel
from typing import Optional, List, Any
import datetime

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SmartPhoto Organizer Pro API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class PhotoResponse(BaseModel):
    id: int
    path: str
    filename: Optional[str] = None
    extension: Optional[str] = None
    size_bytes: Optional[int] = None
    date_taken: Optional[datetime.datetime] = None
    thumbnail_path: Optional[str] = None
    ai_description: Optional[str] = None
    face_ids: Optional[Any] = None
    metadata_: Optional[Any] = None

    model_config = {
        "from_attributes": True,
        "populate_by_name": True
    }

@app.get("/photos", response_model=List[PhotoResponse])
def get_photos(skip: int = Query(0, ge=0), limit: int = Query(50, le=50), db: Session = Depends(get_db)):
    photos = db.query(Photo).offset(skip).limit(limit).all()
    return photos

@app.get("/health")
def health_check():
    return {"status": "ok"}
