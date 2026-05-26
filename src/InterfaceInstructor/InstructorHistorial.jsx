import { useState } from 'react'
import { mockInformes } from '../data/mockData'
import './InstructorHistorial.css'

function StatusBadge({ estado }) {
  const map = {
    'Aprobado': 'badge-aprobado',
    'En Revision': 'badge-revision',
    'Requiere Correcciones': 'badge-correccion',
  }
  return <span className={`badge ${map[estado] || 'badge-pendiente'}`}>{estado}</span>
}

function InstructorHistorial() {
  const [busqueda, setBusqueda] = useState('')
  const [filtroMes, setFiltroMes] = useState('Todos')

  const informes = mockInformes.filter(i => i.instructorId === 1)
  const filtrados = informes.filter(i => {
    const matchB = i.mes.toLowerCase().includes(busqueda.toLowerCase()) || i.id.toLowerCase().includes(busqueda.toLowerCase())
    const matchM = filtroMes === 'Todos' || i.mes.includes(filtroMes)
    return matchB && matchM
  })

  const porAño = {}
  filtrados.forEach(i => {
    const año = i.mes.split(' ')[1] || '2025'
    if (!porAño[año]) porAño[año] = []
    porAño[año].push(i)
  })

  return (
    <div>
      <h2 className="page-title mb-4">Historial de Informes</h2>
      <p className="page-subtitle mb-20">Consulta todos tus informes organizados por período</p>

      <div className="search-bar">
        <div className="search-wrap">
          <SearchIcon />
          <input className="input" placeholder="Buscar por mes, ID..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        </div>
        <select className="select historial-select" value={filtroMes} onChange={e => setFiltroMes(e.target.value)}>
          <option value="Todos">Todos los meses</option>
          {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map(m => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <button className="btn btn-primary btn-sm" onClick={() => alert('Exportando historial...')}>Exportar Historial</button>
      </div>

      {Object.keys(porAño).sort((a, b) => b - a).map(año => (
        <div key={año} className="mb-20">
          <div className="flex items-center gap-12 mb-12">
            <span className="historial-year-title">{año}</span>
            <div className="historial-divider" />
            <span className="text-xs text-muted">{porAño[año].length} informe(s)</span>
          </div>
          {porAño[año].map(inf => (
            <div key={inf.id} className="card mb-12 historial-card-padding">
              <div className="flex justify-between items-center mb-8 wrap gap-8">
                <div className="flex items-center gap-10">
                  <span className="historial-month-title">{inf.mes}</span>
                  <StatusBadge estado={inf.estado} />
                </div>
                <div className="flex gap-8">
                  {inf.fechaEntrega && <span className="text-xs text-muted">{inf.fechaEntrega}</span>}
                  <button className="btn btn-outline btn-sm">Descargar</button>
                </div>
              </div>
              <p className="text-xs text-muted mb-8">ID: {inf.id}</p>
              {inf.revisadoPor && <p className="text-sm text-secondary mb-8">👤 Revisado por: {inf.revisadoPor}</p>}
              {inf.observacion && (
                <div className="informe-inner">{inf.observacion}</div>
              )}
            </div>
          ))}
        </div>
      ))}

      {filtrados.length === 0 && (
        <div className="card historial-empty-state">
          <p className="text-secondary">No se encontraron informes.</p>
        </div>
      )}
    </div>
  )
}

const SearchIcon = () => (
  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

export default InstructorHistorial
