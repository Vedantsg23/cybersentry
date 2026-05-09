from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Float
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

SQLALCHEMY_DATABASE_URL = "sqlite:///./cybersentry.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Threat(Base):
    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    severity = Column(String, index=True) # Low, Medium, High, Critical
    threat_type = Column(String, index=True) # Brute Force, Port Scan, etc.
    source_ip = Column(String)
    description = Column(Text)
    raw_log = Column(Text)
    mitigation = Column(Text)

class Investigation(Base):
    __tablename__ = "investigations"
    
    id = Column(Integer, primary_key=True, index=True)
    threat_id = Column(Integer)
    timestamp = Column(DateTime, default=datetime.utcnow)
    report_content = Column(Text)
    status = Column(String) # Pending, Completed
