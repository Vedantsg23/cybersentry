from fastapi import APIRouter, Depends, UploadFile, File, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from app.models.database import SessionLocal, Threat, Investigation
from app.models import schemas
from app.services import analyzer, chatbot

router = APIRouter()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload", response_model=List[schemas.ThreatResponse])
async def upload_log_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    log_text = content.decode("utf-8")
    
    # Process logs and detect threats
    detected_threats = analyzer.analyze_logs(log_text)
    
    saved_threats = []
    for t_data in detected_threats:
        db_threat = Threat(**t_data)
        db.add(db_threat)
        db.commit()
        db.refresh(db_threat)
        saved_threats.append(db_threat)
        
    return saved_threats

@router.get("/threats", response_model=List[schemas.ThreatResponse])
def get_threats(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    threats = db.query(Threat).order_by(Threat.timestamp.desc()).offset(skip).limit(limit).all()
    return threats

@router.get("/dashboard-stats", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(Threat).count()
    critical = db.query(Threat).filter(Threat.severity == "Critical").count()
    high = db.query(Threat).filter(Threat.severity == "High").count()
    medium = db.query(Threat).filter(Threat.severity == "Medium").count()
    low = db.query(Threat).filter(Threat.severity == "Low").count()
    
    return schemas.DashboardStats(
        total_threats=total,
        critical_threats=critical,
        high_threats=high,
        medium_threats=medium,
        low_threats=low
    )

@router.post("/investigate/{threat_id}", response_model=schemas.InvestigationResponse)
def run_investigation(threat_id: int, db: Session = Depends(get_db)):
    threat = db.query(Threat).filter(Threat.id == threat_id).first()
    if not threat:
        return {"error": "Threat not found"}
        
    report = analyzer.generate_investigation_report(threat)
    
    inv = Investigation(
        threat_id=threat.id,
        report_content=report,
        status="Completed"
    )
    db.add(inv)
    db.commit()
    db.refresh(inv)
    return inv

@router.post("/chat", response_model=schemas.ChatResponse)
def chat_with_ai(request: schemas.ChatRequest):
    reply = chatbot.get_chat_response(request.message, request.context)
    return schemas.ChatResponse(reply=reply)
