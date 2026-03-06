from sqlalchemy import create_engine, Column, Integer, String, DateTime, JSON
from sqlalchemy.orm import declarative_base, sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./photos.db"

# SQLite with WAL mode setup
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# Enable WAL mode on connection
with engine.connect() as conn:
    conn.exec_driver_sql("PRAGMA journal_mode=WAL;")

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Photo(Base):
    __tablename__ = "photos"

    id = Column(Integer, primary_key=True, index=True)
    path = Column(String, unique=True, index=True)
    filename = Column(String)
    extension = Column(String)
    size_bytes = Column(Integer)
    date_taken = Column(DateTime)
    thumbnail_path = Column(String)
    ai_description = Column(String)
    face_ids = Column(JSON)
    metadata_ = Column("metadata", JSON) # Use metadata_ because metadata is reserved by SQLAlchemy Base

# Create tables
Base.metadata.create_all(bind=engine)
