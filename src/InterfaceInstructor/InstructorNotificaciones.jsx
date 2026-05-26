import { useState } from 'react'
import './InstructorNotificaciones.css'

function InstructorNotificaciones({ notifs, setNotifs }) {
  const [tab, setTab] = useState('todas')

  const unread = notifs.filter(n => !n.leida).length

  const filtradas = notifs.filter(n => {
    if (tab === 'noleidas') return !n.leida
    if (tab === 'leidas') return n.leida
    return true
  })

  const marcarLeida = (id) => {
    setNotifs(notifs.map(n => n.id === id ? { ...n, leida: true } : n))
  }

  const marcarTodas = () => {
    setNotifs(notifs.map(n => ({ ...n, leida: true })))
  }

  const eliminar = (id) => {
    setNotifs(notifs.filter(n => n.id !== id))
  }

  const iconoColor = (tipo) => {
    switch (tipo) {
      case 'correccion': return { cls: 'notif-icon-orange', emoji: '⚠️' }
      case 'aprobado': return { cls: 'notif-icon-blue', emoji: '✅' }
      case 'recordatorio': return { cls: 'notif-icon-cyan', emoji: '🔔' }
      default: return { cls: 'notif-icon-purple', emoji: '⚙️' }
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-20 wrap gap-12">
        <div>
          <h2 className="page-title">Notificaciones</h2>
          <p className="page-subtitle">
            {unread > 0 ? `Tienes ${unread} notificación(es) sin leer` : 'Todas las notificaciones leídas'}
          </p>
        </div>
        {unread > 0 && (
          <button className="btn btn-ghost notificaciones-mark-all" onClick={marcarTodas}>
            ✓ Marcar todas como leídas
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs-wrap mb-20">
        <button className={`tab-btn${tab === 'todas' ? ' active' : ''}`} onClick={() => setTab('todas')}>
          Todas ({notifs.length})
        </button>
        <button className={`tab-btn${tab === 'noleidas' ? ' active' : ''}`} onClick={() => setTab('noleidas')}>
          No Leídas ({unread})
        </button>
        <button className={`tab-btn${tab === 'leidas' ? ' active' : ''}`} onClick={() => setTab('leidas')}>
          Leídas ({notifs.filter(n => n.leida).length})
        </button>
      </div>

      {/* Lista */}
      <div className="notificaciones-list">
        {filtradas.length === 0 && (
          <div className="card notificaciones-empty-state">
            <p className="text-secondary">No hay notificaciones en esta categoría.</p>
          </div>
        )}
        {filtradas.map(n => {
          const ic = iconoColor(n.tipo)
          return (
            <div key={n.id} className={`notif-card ${n.leida ? 'read' : `unread-${n.tipo}`}`}>
              <div className="flex gap-12">
                <div className={`notif-icon ${ic.cls} notificaciones-icon-wrapper`}>
                  <span className="notificaciones-icon-text">{ic.emoji}</span>
                </div>
                <div className="notificaciones-content">
                  <div className="flex items-center gap-8 mb-4 wrap">
                    <span className="notificaciones-title">{n.titulo}</span>
                    {!n.leida && <span className="badge badge-new">Nueva</span>}
                  </div>
                  <p className="text-sm text-secondary mb-8 notificaciones-desc">{n.descripcion}</p>
                  <div className="flex gap-12 items-center wrap">
                    <span className="text-xs text-muted">{n.fecha}</span>
                    {n.fechaExacta && <span className="text-xs text-muted">· {n.fechaExacta}</span>}
                  </div>
                  {/* Acciones */}
                  <div className="flex gap-8 mt-10">
                    {!n.leida && (
                      <button className="btn btn-outline btn-sm" onClick={() => marcarLeida(n.id)}>
                        ✓ Marcar como leída
                      </button>
                    )}
                    {n.informeId && (
                      <button className="btn btn-outline btn-sm">👁 Ver Informe</button>
                    )}
                    <button className="btn btn-outline-red btn-sm btn-icon" onClick={() => eliminar(n.id)}>
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default InstructorNotificaciones
