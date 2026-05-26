import { useState, useEffect } from 'react'
import './InstructorDashboard.css'

function InstructorDashboard({ setActive, unread }) {
  const [tiempo, setTiempo] = useState({ dias: 0, horas: 0, min: 0, seg: 0 })

  useEffect(() => {
    const target = new Date('2025-02-15T23:59:59')
    const tick = () => {
      const now = new Date()
      const diff = target - now
      if (diff <= 0) { setTiempo({ dias: 0, horas: 0, min: 0, seg: 0 }); return }
      setTiempo({
        dias: Math.floor(diff / 86400000),
        horas: Math.floor((diff % 86400000) / 3600000),
        min: Math.floor((diff % 3600000) / 60000),
        seg: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const pad = n => String(n).padStart(2, '0')

  return (
    <div>
      {/* Banners */}
      <div className="banner banner-orange mb-12">
        <div>
          <span className="banner-alert-text">⚠️ Tienes 1 informe que requiere correcciones</span>
          <p className="text-sm text-secondary mt-4">Informe de Noviembre 2024 — Coord. Juan Pérez</p>
        </div>
        <button className="btn btn-orange btn-sm" onClick={() => setActive('informes')}>Ver ahora</button>
      </div>
      <div className="banner banner-orange mb-20">
        <div>
          <span className="banner-alert-text">📋 Informe de Febrero 2025 pendiente de entregar</span>
          <p className="text-sm text-secondary mt-4">Fecha límite: 15 Feb 2025</p>
        </div>
        <button className="btn btn-orange btn-sm" onClick={() => setActive('cargar')}>Ver ahora</button>
      </div>

      {/* Header + Countdown */}
      <div className="flex justify-between items-center mb-20 wrap gap-16">
        <div>
          <h2 className="page-title">Bienvenido/a, María Fernanda López Ruiz</h2>
          <p className="page-subtitle">Aquí tienes un resumen de tu actividad en el sistema</p>
        </div>
        <div className="countdown-card countdown-wrapper">
          <div className="countdown-title">Próxima entrega</div>
          <div className="countdown-time">{pad(tiempo.dias)}:{pad(tiempo.horas)}:{pad(tiempo.min)}</div>
          <div className="countdown-date">15 Feb 2025</div>
        </div>
      </div>

      {/* Accesos rápidos */}
      <div className="grid-3 mb-20">
        <div className="quick-card" onClick={() => setActive('cargar')}>
          <div className="quick-icon quick-icon-blue"><UploadIcon /></div>
          <div className="quick-card-title">Cargar Informe</div>
          <div className="text-sm text-secondary">Sube tu informe mensual</div>
        </div>
        <div className="quick-card" onClick={() => setActive('informes')}>
          <div className="quick-icon quick-icon-blue"><FileIcon /></div>
          <div className="quick-card-title">Mis Informes</div>
          <div className="text-sm text-secondary">Ver historial completo</div>
        </div>
        <div className="quick-card" onClick={() => setActive('notificaciones')}>
          <div className="quick-icon quick-icon-orange"><BellIcon /></div>
          <div className="quick-card-title">Notificaciones</div>
          <div className="text-sm text-secondary">{unread} nuevas notificaciones</div>
        </div>
      </div>

      {/* Métricas */}
      <p className="section-title">Resumen de Desempeño</p>
      <div className="grid-3">
        <MetricCard label="Tasa de Aprobación" value="75%" color="progress-blue" percent={75} />
        <MetricCard label="Entregas Puntuales" value="100%" color="progress-green" percent={100} />
        <MetricCard label="Tiempo de Revisión" value="2.5d" info="Promedio de días" noBar />
      </div>
    </div>
  )
}

function MetricCard({ label, value, color, percent, info, noBar }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {!noBar ? (
        <div className="progress-wrap">
          <div className={`progress-bar ${color}`} style={{ width: `${percent}%` }} />
        </div>
      ) : (
        <div className="text-xs text-muted">{info}</div>
      )}
    </div>
  )
}

const UploadIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/></svg>
const FileIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
const BellIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" strokeLinejoin="round"/></svg>

export default InstructorDashboard
