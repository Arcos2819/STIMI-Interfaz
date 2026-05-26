import { useState, useEffect } from 'react'
import './CoordinadorDashboard.css'

function CoordinadorDashboard({ setActive }) {
  const [tiempo, setTiempo] = useState({ dias: 0, horas: 0, min: 0, seg: 0 })

  useEffect(() => {
    const target = new Date('2025-02-28T23:59:59')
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

  const metricas = [
    { label: 'Instructores Activos', value: '235', sub: 'de 247 total', iconCls: 'metric-icon-blue', color: '#60a5fa', icon: UsersIcon },
    { label: 'Pendientes de Revisar', value: '15', sub: 'requieren atención', iconCls: 'metric-icon-orange', color: '#fb923c', icon: ClockIcon },
    { label: 'Informes Revisados', value: '232', sub: 'este mes', iconCls: 'metric-icon-blue', color: '#60a5fa', icon: CheckIcon },
    { label: 'Tasa de Aprobación', value: '89%', sub: 'promedio general', iconCls: 'metric-icon-blue', color: '#60a5fa', icon: TrendIcon },
  ]

  return (
    <div>
      {/* Banners */}
      <div className="banner banner-orange mb-12">
        <div>
          <span className="banner-title">📋 15 informes pendientes de revisar. Revisa antes de la fecha de pago.</span>
          <p className="text-sm text-secondary mt-4">Algunos informes llevan más de 2 días esperando revisión</p>
        </div>
        <button className="btn btn-orange btn-sm" onClick={() => setActive('revisar')}>Revisar ahora</button>
      </div>
      <div className="banner banner-orange mb-24">
        <div>
          <span className="banner-title">⏰ 3 informes con más de 2 días de espera</span>
          <p className="text-sm text-secondary mt-4">Requieren atención inmediata</p>
        </div>
        <button className="btn btn-orange btn-sm" onClick={() => setActive('revisar')}>Revisar ahora</button>
      </div>

      {/* Header + Countdown */}
      <div className="flex justify-between items-center mb-20 wrap gap-16">
        <div>
          <h2 className="page-title">Dashboard de Coordinación</h2>
          <p className="page-subtitle">Resumen general de la gestión de informes mensuales</p>
        </div>
        <div className="countdown-card countdown-card-min-width">
          <div className="countdown-title">Fecha límite entregas</div>
          <div className="countdown-time">{pad(tiempo.dias)}:{pad(tiempo.horas)}:{pad(tiempo.min)}</div>
          <div className="countdown-date">28 Feb 2025</div>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid-4 mb-20">
        {metricas.map((m, i) => (
          <div key={i} className="metric-card">
            <div className="flex justify-between items-center">
              <span className="metric-label">{m.label}</span>
              <div className={`metric-icon ${m.iconCls}`}><m.icon /></div>
            </div>
            <div className="metric-value" style={{ color: m.color }}>{m.value}</div>
            <div className="metric-sub">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Card urgente */}
      <div className="card card-orange">
        <div className="flex items-center gap-16">
          <span className="urgent-icon">⚠️</span>
          <div className="flex-1">
            <p className="urgent-title">
              3 informe(s) esperando revisión urgente
            </p>
            <p className="text-sm urgent-subtitle">
              Llevan más de 2 días sin ser revisados. El instructor está esperando respuesta.
            </p>
          </div>
          <button className="btn btn-orange" onClick={() => setActive('revisar')}>Revisar Ahora</button>
        </div>
      </div>

      {/* Estadísticas adicionales */}
      <div className="grid-3 mt-20">
        {[
          { label: 'Aprobados este mes', value: 185, color: '#4ade80', icon: '✅' },
          { label: 'Devueltos para corrección', value: 32, color: '#fb923c', icon: '↩️' },
          { label: 'Pendientes por crear', value: 12, color: '#c084fc', icon: '📝' },
        ].map((s, i) => (
          <div key={i} className="card text-center">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-secondary">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const UsersIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M9 11a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const ClockIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const CheckIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
const TrendIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>

export default CoordinadorDashboard
