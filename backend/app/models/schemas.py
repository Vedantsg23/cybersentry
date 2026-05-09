from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ThreatBase(BaseModel):
    severity: str
    threat_type: str
    source_ip: str
    description: str
    raw_log: str
    mitigation: str

class ThreatCreate(ThreatBase):
    pass

class ThreatResponse(ThreatBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

class InvestigationResponse(BaseModel):
    id: int
    threat_id: int
    timestamp: datetime
    report_content: str
    status: str

    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str

class DashboardStats(BaseModel):
    total_threats: int
    critical_threats: int
    high_threats: int
    medium_threats: int
    low_threats: int
