import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState(null) // YZ Raporunu tutacak
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    deadline: ""
  })

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/tasks/")
      setTasks(response.data.reverse())
    } catch (error) {
      console.error("Hata:", error)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        deadline: formData.deadline ? formData.deadline : null
      }
      await axios.post("http://127.0.0.1:8000/tasks/", payload)
      fetchTasks()
      setFormData({ title: "", description: "", priority: "Medium", deadline: "" })
    } catch (error) {
      alert("Hata oluştu!")
    }
  }

  const handleDelete = async (id) => {
    if(window.confirm("Silmek istediğine emin misin?")) {
      await axios.delete(`http://127.0.0.1:8000/tasks/${id}`)
      fetchTasks()
    }
  }

  // --- YZ ANALİZ FONKSİYONU ---
  const handleAnalyze = async () => {
    setLoading(true)
    setAnalysis(null) // Önceki raporu temizle
    try {
      const response = await axios.post("http://127.0.0.1:8000/analyze/")
      setAnalysis(response.data.analysis)
    } catch (error) {
      alert("YZ Analizi sırasında hata oluştu. Backend terminalini kontrol et.")
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return "Tarih Yok"
    const date = new Date(dateString)
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) + 
           " " + date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute:'2-digit' })
  }

  return (
    <div className="container">
      <header>
        <h1>⚡ TaskMaster AI</h1>
        <p className="subtitle">Yapay Zeka Destekli Akıllı Görev Yönetimi</p>
      </header>

      {/* --- YZ ANALİZ BUTONU --- */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <button 
          onClick={handleAnalyze} 
          disabled={loading || tasks.length === 0}
          className="add-btn"
          style={{ 
            background: 'linear-gradient(45deg, #FF512F, #DD2476)', 
            maxWidth: '300px',
            boxShadow: '0 4px 15px rgba(221, 36, 118, 0.4)'
          }}
        >
          {loading ? "🤖 Yapay Zeka Düşünüyor..." : "✨ Görevlerimi Analiz Et"}
        </button>
      </div>

      {/* --- YZ SONUÇ KUTUSU --- */}
      {analysis && (
        <div className="glass-panel" style={{ borderLeft: '5px solid #00d2ff', animation: 'fadeInDown 0.5s' }}>
          <h3 style={{color: '#00d2ff', marginBottom: '15px'}}>🤖 Yapay Zeka Raporu</h3>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#e0e0e0' }}>
            {analysis}
          </div>
        </div>
      )}

      {/* --- FORM --- */}
      <div className="glass-panel">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input 
              type="text" 
              name="title" 
              placeholder="Görev başlığı nedir?" 
              value={formData.title} 
              onChange={handleChange} 
              required 
              autoComplete="off"
            />
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="Düşük">🟢 Düşük Öncelik</option>
              <option value="Orta">🟠 Orta Öncelik</option>
              <option value="Yüksek">🔴 Yüksek Öncelik</option>
            </select>
          </div>

          <div style={{marginBottom: '20px'}}>
            <textarea 
              name="description" 
              placeholder="Detaylı açıklama (Opsiyonel)" 
              value={formData.description} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-grid">
            <input 
              type="datetime-local" 
              name="deadline" 
              value={formData.deadline} 
              onChange={handleChange} 
            />
            <button type="submit" className="add-btn">🚀 Ekle</button>
          </div>
        </form>
      </div>

      {/* --- LİSTE --- */}
      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task.id} className={`task-card priority-${task.priority.toLowerCase()}`}>
            <div className="task-content">
              <div className="card-header">
                <h3>{task.title}</h3>
                <span className={`priority-badge badge-${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>
              <p className="task-desc">{task.description}</p>
            </div>
            
            <div className="task-actions">
              <span className="task-date">🕒 {formatDate(task.deadline)}</span>
              <button onClick={() => handleDelete(task.id)} className="delete-btn">🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App