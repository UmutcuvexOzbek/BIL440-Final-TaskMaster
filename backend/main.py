from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from datetime import datetime
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import google.generativeai as genai
import os

DATABASE_URL = "sqlite:///./tasks.db"
app = FastAPI()

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()



class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    priority = Column(String, nullable=False)
    deadline = Column(DateTime, nullable=True)
    is_completed = Column(Boolean, default=False)

   

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    priority: str
    deadline: Optional[datetime] = None

class TaskResponse(TaskCreate):
    id: int
    is_completed: bool

    class Config:
        orm_mode = True




app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # React için geliştirirken serbest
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

@app.post("/tasks/", response_model=TaskResponse)
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    db_task = Task(
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        is_completed=False
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

from typing import List

@app.get("/tasks/", response_model=List[TaskResponse])
def get_tasks(db: Session = Depends(get_db)):
    tasks = db.query(Task).all()
    return tasks

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}

Base.metadata.create_all(bind=engine)


# --- YZ ANALİZ MODÜLÜ ---

# BURAYA KENDİ KEYİNİ YAPIŞTIR
genai.configure(api_key="AIzaSyD7GbB6Ks-32SwcM122zfIXewzwwFII7fo") 

class AnalysisResponse(BaseModel):
    analysis: str

@app.post("/analyze/", response_model=AnalysisResponse)
def analyze_tasks(db: Session = Depends(get_db)):
    # 1. Tüm görevleri veritabanından çek
    tasks = db.query(Task).filter(Task.is_completed == False).all()
    
    if not tasks:
        return {"analysis": "Analiz edilecek aktif görev bulunmuyor."}

    # 2. Görevleri metne dök (Prompt Hazırlığı)
    tasks_text = "\n".join([
        f"- ID:{t.id} | Görev: {t.title} | Öncelik: {t.priority} | Tarih: {t.deadline} | Açıklama: {t.description}"
        for t in tasks
    ])

    # 3. YZ'ye gönderilecek emir (Prompt)
    prompt = f"""
    Sen uzman bir proje yöneticisisin. Aşağıdaki görev listesini analiz et:
    
    {tasks_text}
    
    Lütfen şu 3 başlıkta kısa ve net bir rapor yaz (Türkçe):
    1. 🚨 **Risk Analizi:** Hangi görevlerin süresi çok daralmış veya gecikme riski var?
    2. 🔄 **Öncelik Önerisi:** Hangi görevlerin önceliği artırılmalı veya düşürülmeli? Neden?
    3. 💡 **Akıllı Tavsiye:** Bu iş yükünü yönetmek için bir strateji önerisi.
    
    Cevabı Markdown formatında ver.
    """

    try:
        # 4. Gemini Pro modelini çağır
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)
        return {"analysis": response.text}
    except Exception as e:
        return {"analysis": f"YZ servisine bağlanırken hata oluştu: {str(e)}"}