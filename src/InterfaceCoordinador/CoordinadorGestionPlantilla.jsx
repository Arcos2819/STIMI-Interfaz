import { useState } from 'react'
import { obligacionesContractuales } from '../data/mockData'
import './CoordinadorGestionPlantilla.css'

function CoordinadorGestionPlantilla() {
  const [editando, setEditando] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  return (
    <div>
      <div className="flex justify-between items-center mb-24 wrap gap-12">
        <div>
          <h2 className="page-title">Plantilla Informe GC</h2>
          <p className="page-subtitle">Gestión Contractual · Versión 2 — Actualizada el 14/05/2025</p>
        </div>
        <span className="badge badge-activo badge-activa-style">Activa</span>
      </div>

      {/* Card plantilla actual */}
      <div className="card mb-20">
        <div className="flex justify-between items-start wrap gap-12">
          <div>
            <div className="flex items-center gap-10 mb-8">
              <span className="doc-icon-large">📄</span>
              <div>
                <p className="plantilla-title">Plantilla Actual</p>
                <p className="text-sm text-secondary">GRF-F-063 V04 · {obligacionesContractuales.length} obligaciones contractuales</p>
              </div>
            </div>
            <div className="flex gap-12 wrap">
              <span className="text-xs text-muted">📅 Última actualización: 14 de Mayo de 2025</span>
              <span className="text-xs text-muted">📝 Formato GTH-F-062 V10</span>
            </div>
          </div>
          <div className="flex gap-8">
            <button className="btn btn-outline" onClick={() => showToast('Descargando plantilla actual...')}>Descargar Plantilla</button>
            <button className="btn btn-primary" onClick={() => setEditando(!editando)}>
              {editando ? 'Cancelar Edición' : 'Editar Plantilla'}
            </button>
          </div>
        </div>
      </div>

      {/* Subir nueva plantilla */}
      <div className="card mb-20">
        <p className="section-title">Cargar Nueva Versión</p>
        <div className="upload-zone" onClick={() => showToast('Seleccionar archivo de plantilla...')}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.5">
            <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="upload-subtitle">Arrastra o haz clic para subir nueva plantilla</p>
          <p className="text-sm text-muted">PDF, Word o Excel · Máximo 20MB</p>
        </div>
      </div>

      {/* Obligaciones */}
      <div className="card">
        <div className="flex justify-between items-center mb-16">
          <p className="section-title m-0">Obligaciones Contractuales ({obligacionesContractuales.length})</p>
          {editando && (
            <div className="flex gap-8">
              <button className="btn btn-primary btn-sm" onClick={() => { setEditando(false); showToast('Plantilla actualizada correctamente.') }}>Guardar Cambios</button>
            </div>
          )}
        </div>
        <div className="flex-col-gap-10">
          {obligacionesContractuales.map((ob, i) => (
            <div key={i} className="flex gap-12 items-start obligation-item">
              <div className="obligation-num mt-2">{i + 1}</div>
              {editando ? (
                <textarea
                  className="textarea flex-1 min-h-60"
                  defaultValue={ob}
                />
              ) : (
                <p className="obligation-text">
                  <span className="check-icon-blue">✓</span> {ob}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {toast && <div className="toast"><span className="toast-icon">✓</span> {toast}</div>}
    </div>
  )
}

export default CoordinadorGestionPlantilla
