# 🚀 TaskMaster AI - Akıllı Görev Yönetim Sistemi

![Python](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React_Vite-61DAFB?style=flat&logo=react&logoColor=black)
![Database](https://img.shields.io/badge/Database-SQLite-003B57?style=flat&logo=sqlite&logoColor=white)
![AI](https://img.shields.io/badge/AI-Google_Gemini-8E75B2?style=flat&logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**TaskMaster AI**, klasik yapılacaklar listesi (To-Do List) uygulamalarının ötesine geçen; yapay zeka destekli risk analizi, önceliklendirme ve akıllı tavsiyeler sunan modern bir web uygulamasıdır.

---

## ✨ Temel Özellikler

* **🧠 YZ Destekli Risk Analizi:** Google Gemini entegrasyonu ile görevlerinizi analiz eder, gizli riskleri ve yaklaşan teslim tarihlerini raporlar.
* **🎨 Glassmorphism Arayüz:** Modern, şeffaf ve kullanıcı dostu "Buzlu Cam" tasarım dili.
* **⚡ Gerçek Zamanlı Önceliklendirme:** Görev aciliyetine göre renk kodlaması (High: 🔴, Medium: 🟠, Low: 🟢).
* **🛡️ Güçlü Backend:** Python FastAPI ve Pydantic ile güvenli veri doğrulama ve hızlı API yanıtları.
* **📊 Veri Kalıcılığı:** SQLite veritabanı ile kurulum gerektirmeyen taşınabilir yapı.

---

## 🏗️ Sistem Mimarisi

Proje, **Client-Server** mimarisi üzerine inşa edilmiştir:

1.  **Frontend:** React + Vite + Axios
2.  **Backend:** Python FastAPI + SQLAlchemy
3.  **Database:** SQLite (`tasks.db`)
4.  **AI Service:** Google Gemini 1.5 Flash API

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin.

### 1. Backend Kurulumu (FastAPI)

```bash
# Backend klasörüne git
cd backend

# Sanal ortam oluştur (Opsiyonel ama önerilir)
python -m venv venv
# Windows için aktivasyon:
venv\Scripts\activate
# Mac/Linux için aktivasyon:
source venv/bin/activate

# Gerekli kütüphaneleri yükle
pip install -r requirements.txt

# .env dosyasını oluştur ve içine API anahtarını ekle
# (Örnek: GEMINI_API_KEY="senin_api_anahtarin")

# Sunucuyu başlat
uvicorn main:app --reload

# Frontend klasörüne git
cd frontend

# Paketleri yükle
npm install

# Uygulamayı başlat
npm run dev