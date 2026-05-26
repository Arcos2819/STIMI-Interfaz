import { useState } from 'react'
import { mockInformes } from '../data/mockData'
import './InstructorMisInformes.css'

function StatusBadge({ estado }) {
  const map = {
    'Aprobado': 'badge-aprobado',
    'En Revision': 'badge-revision',
    'Requiere Correcciones': 'badge-correccion',
    'Pendiente': 'badge-pendiente',
  }
  return <span className={`badge ${map[estado] || 'badge-pendiente'}`}>{estado}</span>
}

function InstructorMisInformes({ setActive }) {
  const informes = mockInformes.filter(i => i.instructorId === 1)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('Todos')

  const filtrados = informes.filter(i => {
    const matchBusq = i.mes.toLowerCase().includes(busqueda.toLowerCase()) || i.id.toLowerCase().includes(busqueda.toLowerCase())
    const matchEstado = filtroEstado === 'Todos' || i.estado === filtroEstado
    return matchBusq && matchEstado
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-20 wrap gap-12">
        <div>
          <h2 className="page-title">Mis Informes</h2>
          <p className="page-subtitle">Historial de informes enviados y su estado actual</p>
        </div>
        <button className="btn btn-primary" onClick={() => setActive('cargar')}>+ Cargar Nuevo</button>
      </div>

      {/* Filtros */}
      <div className="search-bar">
        <div className="search-wrap">
          <SearchIcon />
          <input className="input" placeholder="Buscar por mes o ID..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        </div>
        <select className="select misinformes-select" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
          <option>Todos</option>
          <option>Aprobado</option>
          <option>En Revision</option>
          <option>Requiere Correcciones</option>
        </select>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid-4 mb-20">
        {[
          { label: 'Total', value: informes.length, color: '#60a5fa' },
          { label: 'Aprobados', value: informes.filter(i => i.estado === 'Aprobado').length, color: '#4ade80' },
          { label: 'En Revisión', value: informes.filter(i => i.estado === 'En Revision').length, color: '#60a5fa' },
          { label: 'Con Correcciones', value: informes.filter(i => i.estado === 'Requiere Correcciones').length, color: '#fb923c' },
        ].map((s, i) => (
          <div key={i} className="card misinformes-stat-card">
            <div className="misinformes-stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-secondary">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Lista de informes */}
      {filtrados.length === 0 && (
        <div className="card misinformes-empty-state">
          <p className="text-secondary">No se encontraron informes.</p>
        </div>
      )}
      {filtrados.map(inf => (
        <div key={inf.id} className={`informe-card ${inf.estado === 'Requiere Correcciones' ? 'orange' : ''}`}>
          <div className="flex justify-between items-center mb-8 wrap gap-8">
            <div className="flex items-center gap-12">
              <span className="misinformes-month-title">{inf.mes}</span>
              <StatusBadge estado={inf.estado} />
            </div>
            <div className="flex gap-8">
              <button className="btn btn-outline btn-sm">Ver Detalle</button>
              <button className="btn btn-outline btn-sm">Descargar PDF</button>
              {inf.estado === 'Requiere Correcciones' && (
                <button className="btn btn-orange btn-sm" onClick={() => setActive('cargar')}>Cargar Corrección</button>
              )}
            </div>
          </div>
          <p className="text-xs text-muted mb-8">ID: {inf.id}</p>
          <div className="flex gap-20 wrap mb-8">
            {inf.fechaEntrega && <span className="text-sm text-secondary">📅 Entrega: {inf.fechaEntrega}</span>}
            {inf.fechaRevision && <span className="text-sm text-secondary">✅ Revisado: {inf.fechaRevision}</span>}
            {inf.revisadoPor && <span className="text-sm text-secondary">👤 Por: {inf.revisadoPor}</span>}
          </div>
          {inf.observacion && (
            <div className="informe-inner">
              <span className="misinformes-obs-label">Observación:</span>
              {inf.observacion}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

const SearchIcon = () => (
  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

export default InstructorMisInformes
