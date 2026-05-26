import { useState } from 'react'
import { mockInstructores } from '../data/mockData'
import './CoordinadorExportar.css'

function CoordinadorExportar() {
  const [instructor, setInstructor] = useState('')
  const [mes, setMes] = useState('')
  const [año, setAño] = useState('2025')
  const [checks, setChecks] = useState({
    resumen: true,
    informes: true,
    estadisticas: true,
    observaciones: false,
    firmas: false,
  })
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const toggleCheck = (key) => setChecks({ ...checks, [key]: !checks[key] })

  const checkLabels = {
    resumen: 'Resumen General',
    informes: 'Lista de Informes',
    estadisticas: 'Estadísticas y Métricas',
    observaciones: 'Observaciones y Comentarios',
    firmas: 'Registros de Firmas',
  }

  return (
    <div>
      <h2 className="page-title mb-4">Exportar e Imprimir Informes</h2>
      <p className="page-subtitle mb-24">Genera reportes personalizados en diferentes formatos</p>

      <div className="export-layout">
        {/* Config izquierda */}
        <div className="export-config-col">
          <div className="card">
            <p className="section-title">Configuración del Reporte</p>

            <div className="form-group mb-14">
              <label className="form-label">Instructor</label>
              <select className="select" value={instructor} onChange={e => setInstructor(e.target.value)}>
                <option value="">Todos los instructores</option>
                {mockInstructores.map(i => <option key={i.id} value={i.id}>{i.nombre}</option>)}
              </select>
            </div>

            <div className="grid-2 mb-14 grid-gap-12">
              <div className="form-group">
                <label className="form-label">Mes</label>
                <select className="select" value={mes} onChange={e => setMes(e.target.value)}>
                  <option value="">Todos los meses</option>
                  {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Año</label>
                <select className="select" value={año} onChange={e => setAño(e.target.value)}>
                  <option>2025</option>
                  <option>2024</option>
                  <option>2023</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label form-label-content">Contenido a incluir</label>
              {Object.entries(checkLabels).map(([key, label]) => (
                <label key={key} className="checkbox-group">
                  <input type="checkbox" checked={checks[key]} onChange={() => toggleCheck(key)} />
                  {label}
                </label>
              ))}
            </div>
          </div>

          {/* Botones export */}
          <div className="export-buttons-col">
            <button className="btn btn-red btn-lg" onClick={() => showToast('Generando reporte PDF...')}>
              📄 Exportar PDF
            </button>
            <button className="btn btn-primary btn-lg" onClick={() => showToast('Generando reporte Excel...')}>
              📊 Exportar Excel
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => showToast('Abriendo diálogo de impresión...')}>
              🖨️ Imprimir
            </button>
          </div>
        </div>

        {/* Vista previa derecha */}
        <div>
          <div className="preview-box">
            <div className="preview-logo">
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="preview-title">CGDSS Yamboro</p>
            <p className="text-sm text-secondary mb-2">Tecnoparque SENA</p>
            <p className="text-xs text-muted mb-20">Pitalito, Huila — Colombia</p>

            <div className="preview-content">
              <p className="preview-content-title">Vista previa del reporte</p>

              {instructor && (
                <div className="preview-info-box">
                  <p className="text-xs text-muted">Instructor</p>
                  <p className="text-sm font-semibold text-primary">{mockInstructores.find(i => String(i.id) === instructor)?.nombre}</p>
                </div>
              )}
              {(mes || año) && (
                <div className="preview-info-box">
                  <p className="text-xs text-muted">Período</p>
                  <p className="text-sm font-semibold text-primary">{mes || 'Todos los meses'} {año}</p>
                </div>
              )}

              <p className="text-xs text-muted mb-8">Contenido del reporte:</p>
              {Object.entries(checkLabels).filter(([key]) => checks[key]).map(([key, label]) => (
                <div key={key} className="flex items-center gap-8 mb-6">
                  <span className="check-icon">✓</span>
                  <span className="text-sm text-secondary">{label}</span>
                </div>
              ))}
              {!Object.values(checks).some(Boolean) && (
                <p className="text-xs text-muted empty-selection-msg">Selecciona al menos un elemento</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="toast"><span className="toast-icon">✓</span> {toast}</div>}
    </div>
  )
}

export default CoordinadorExportar
