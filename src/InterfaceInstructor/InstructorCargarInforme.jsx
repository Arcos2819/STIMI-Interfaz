import { useState } from 'react'
import { obligacionesContractuales } from '../data/mockData'
import './InstructorCargarInforme.css'

function InstructorCargarInforme() {
  const [paso, setPaso] = useState(1)
  const [subTab, setSubTab] = useState('datos')
  const [carpetaCreada, setCarpetaCreada] = useState(false)
  const [archivoPDF, setArchivoPDF] = useState(null)
  const [toast, setToast] = useState('')

  // Datos Generales
  const [mes, setMes] = useState('')
  const [contrato, setContrato] = useState('')
  const [supervisor, setSupervisor] = useState('')
  const [contratista, setContratista] = useState('')
  const [cedulaContratista, setCedulaContratista] = useState('')

  // Obligaciones
  const [acciones, setAcciones] = useState(Array(obligacionesContractuales.length).fill(''))

  // Desplazamientos
  const [desplazamientos, setDesplazamientos] = useState([
    { orden: '', lugar: '', fechaIni: '', fechaFin: '' },
    { orden: '', lugar: '', fechaIni: '', fechaFin: '' },
    { orden: '', lugar: '', fechaIni: '', fechaFin: '' },
  ])

  // GF
  const [mesGF, setMesGF] = useState('')
  const [contratoGF, setContratoGF] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const addDesplaz = () => setDesplazamientos([...desplazamientos, { orden: '', lugar: '', fechaIni: '', fechaFin: '' }])
  const removeDesplaz = (i) => setDesplazamientos(desplazamientos.filter((_, idx) => idx !== i))
  const updateDesplaz = (i, field, val) => {
    const updated = [...desplazamientos]
    updated[i][field] = val
    setDesplazamientos(updated)
  }

  const subTabs = [
    { key: 'datos', label: 'Datos Generales' },
    { key: 'obligaciones', label: 'Obligaciones' },
    { key: 'desplazamientos', label: 'Desplazamientos' },
    { key: 'resumen', label: 'Resumen' },
  ]

  return (
    <div>
      <h2 className="page-title mb-4">Cargar Informe</h2>
      <p className="page-subtitle mb-20">Gestiona tu informe mensual de gestión contractual</p>

      {/* Tabs pasos */}
      <div className="flex gap-8 mb-20">
        {[
          { n: 1, label: 'Paso 1: Generar Informe GC' },
          { n: 2, label: 'Paso 2: Cargar Informe GF' },
        ].map(t => (
          <button key={t.n} className="step-button" onClick={() => setPaso(t.n)}
            style={{
              background: paso === t.n ? 'var(--blue-600)' : 'var(--bg-card)',
              color: paso === t.n ? 'white' : 'var(--text-secondary)'
            }}>
            <span className="step-number" style={{
              background: paso === t.n ? 'rgba(255,255,255,0.25)' : 'var(--bg-card2)'
            }}>{t.n}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* ======= PASO 1: GC ======= */}
      {paso === 1 && (
        <div>
          {/* Header acciones */}
          <div className="flex justify-between items-center mb-16 wrap gap-8">
            <div>
              <span className="format-title">Formato GTH-F-062 V10</span>
              <p className="text-sm text-secondary">Informe de Gestión Contractual</p>
            </div>
            <div className="flex gap-8">
              <button className="btn btn-outline btn-sm">Cargar Borrador</button>
              <button className="btn btn-outline btn-sm" onClick={() => showToast('Borrador guardado correctamente.')}>Guardar Borrador</button>
              <button className="btn btn-primary btn-sm" onClick={() => showToast('Generando PDF...')}>Generar PDF</button>
            </div>
          </div>

          {/* Sub-tabs */}
          <div className="tabs-wrap mb-20">
            {subTabs.map(t => (
              <button key={t.key} className={`tab-btn${subTab === t.key ? ' active' : ''}`} onClick={() => setSubTab(t.key)}>{t.label}</button>
            ))}
          </div>

          {/* DATOS GENERALES */}
          {subTab === 'datos' && (
            <div className="flex-col-20">
              <div className="card">
                <p className="section-title">Información del Informe</p>
                <div className="grid-2 gap-16">
                  <div className="form-group">
                    <label className="form-label">Ciudad y Departamento</label>
                    <input className="input readonly-input" value="Pitalito Huila" readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mes *</label>
                    <select className="select" value={mes} onChange={e => setMes(e.target.value)}>
                      <option value="">Seleccione el mes</option>
                      {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map(m => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Año</label>
                    <input className="input readonly-input" value="2025" readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Número de Contrato *</label>
                    <input className="input" placeholder="Ej: 2025-001" value={contrato} onChange={e => setContrato(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="card">
                <p className="section-title">Datos del Supervisor</p>
                <div className="grid-2 gap-16">
                  <div className="form-group">
                    <label className="form-label">Nombre del Supervisor / Coordinador *</label>
                    <input className="input" placeholder="Nombre completo" value={supervisor} onChange={e => setSupervisor(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nombre de la Sede</label>
                    <input className="input readonly-input" value="Yamboro" readOnly />
                  </div>
                </div>
              </div>

              <div className="card">
                <p className="section-title">Datos del Contratista</p>
                <div className="grid-2 gap-16">
                  <div className="form-group">
                    <label className="form-label">Nombre Completo del Contratista *</label>
                    <input className="input" placeholder="Nombre y apellidos" value={contratista} onChange={e => setContratista(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cédula de Ciudadanía *</label>
                    <input className="input" placeholder="Número de cédula" value={cedulaContratista} onChange={e => setCedulaContratista(e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* OBLIGACIONES */}
          {subTab === 'obligaciones' && (
            <div className="flex-col-14">
              {obligacionesContractuales.map((ob, i) => (
                <div key={i} className="obligation-card">
                  <div className="flex gap-12 mb-12">
                    <div className="obligation-num">{i + 1}</div>
                    <p className="obligation-text">{ob}</p>
                  </div>
                  <div className="form-group mb-8">
                    <label className="form-label">Acciones Realizadas</label>
                    <textarea
                      className="textarea"
                      placeholder="Describa las acciones realizadas para cumplir esta obligación"
                      value={acciones[i]}
                      onChange={e => {
                        const updated = [...acciones]
                        updated[i] = e.target.value
                        setAcciones(updated)
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted">Evidencias: Anexo: Obligación {i + 1} — {ob.substring(0, 50)}...</p>
                </div>
              ))}
            </div>
          )}

          {/* DESPLAZAMIENTOS */}
          {subTab === 'desplazamientos' && (
            <div>
              <div className="flex justify-between items-center mb-16">
                <p className="section-title margin-0">Desplazamientos Realizados</p>
                <button className="btn btn-primary btn-sm" onClick={addDesplaz}>+ Agregar Desplazamiento</button>
              </div>
              {desplazamientos.map((d, i) => (
                <div key={i} className="card mb-12">
                  <div className="flex justify-between items-center mb-12">
                    <span className="desplaz-title">Desplazamiento {i + 1}</span>
                    <button className="btn btn-icon btn-outline-red" onClick={() => removeDesplaz(i)}>
                      <TrashIcon />
                    </button>
                  </div>
                  <div className="grid-2 gap-14">
                    <div className="form-group">
                      <label className="form-label">No. Orden de Viaje</label>
                      <input className="input" placeholder="Ej: OV-001" value={d.orden} onChange={e => updateDesplaz(i, 'orden', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Lugar de Desplazamiento</label>
                      <input className="input" placeholder="Municipio o vereda" value={d.lugar} onChange={e => updateDesplaz(i, 'lugar', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Fecha Inicial</label>
                      <input className="input" type="date" value={d.fechaIni} onChange={e => updateDesplaz(i, 'fechaIni', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Fecha Final</label>
                      <input className="input" type="date" value={d.fechaFin} onChange={e => updateDesplaz(i, 'fechaFin', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* RESUMEN */}
          {subTab === 'resumen' && (
            <div className="card">
              <p className="section-title">Vista Previa — Resumen del Informe</p>
              <div className="flex-col-12">
                <ResumenFila label="Formato" value="GTH-F-062 V10" />
                <ResumenFila label="Ciudad y Departamento" value="Pitalito Huila" />
                <ResumenFila label="Mes" value={mes || '—'} />
                <ResumenFila label="Año" value="2025" />
                <ResumenFila label="N° Contrato" value={contrato || '—'} />
                <ResumenFila label="Supervisor" value={supervisor || '—'} />
                <ResumenFila label="Sede" value="Yamboro" />
                <ResumenFila label="Contratista" value={contratista || '—'} />
                <ResumenFila label="Cédula" value={cedulaContratista || '—'} />
                <ResumenFila label="Obligaciones diligenciadas" value={`${acciones.filter(a => a.trim() !== '').length} / ${obligacionesContractuales.length}`} />
                <ResumenFila label="Desplazamientos" value={desplazamientos.filter(d => d.lugar).length} />
              </div>
              <div className="mt-20">
                <button className="btn btn-primary" onClick={() => showToast('PDF generado correctamente.')}>Generar PDF Final</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======= PASO 2: GF ======= */}
      {paso === 2 && (
        <div className="flex-col-20">
          <div className="card">
            <p className="section-title">Información del Informe GF</p>
            <div className="grid-3 gap-14">
              <div className="form-group">
                <label className="form-label">Mes *</label>
                <select className="select" value={mesGF} onChange={e => setMesGF(e.target.value)}>
                  <option value="">Seleccione el mes</option>
                  {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map(m => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Año *</label>
                <input className="input readonly-input" value="2026" readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Número de Contrato *</label>
                <input className="input" placeholder="Ej: 2026-001" value={contratoGF} onChange={e => setContratoGF(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card">
            <p className="section-title">Carpeta del Informe GF</p>
            {!carpetaCreada ? (
              <div className="empty-folder-state">
                <FolderIcon />
                <p className="text-secondary mb-12 mt-16">No hay carpeta creada para este mes</p>
                <p className="text-xs text-muted mb-20">Crea la carpeta para poder subir tu informe GF</p>
                <button className="btn btn-primary" onClick={() => { setCarpetaCreada(true); showToast('Carpeta creada exitosamente.') }}>
                  Crear Carpeta
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-12 mb-20 card-sm folder-info">
                  <FolderOrangeIcon />
                  <span className="folder-title">
                    GF - {mesGF || 'Mayo'} de 2026
                  </span>
                </div>
                <div className="upload-zone" onClick={() => document.getElementById('pdfInput').click()}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.5">
                    <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <p className="upload-title">Sube aquí tu Informe GF completo en PDF</p>
                  <p className="text-sm text-muted">Solo PDF, máximo 50MB</p>
                  <input id="pdfInput" type="file" accept=".pdf" className="hidden-input" onChange={e => { if (e.target.files[0]) { setArchivoPDF(e.target.files[0]); showToast(`Archivo "${e.target.files[0].name}" cargado.`) } }} />
                </div>
                {archivoPDF && (
                  <div className="flex items-center gap-8 mt-12 file-info">
                    <span className="success-icon">✓</span>
                    <span className="text-sm text-primary">{archivoPDF.name}</span>
                    <span className="text-xs text-muted">({(archivoPDF.size / 1024).toFixed(0)} KB)</span>
                  </div>
                )}
                <div className="flex gap-8 mt-16">
                  <button className="btn btn-outline" onClick={() => showToast('Informe guardado como borrador.')}>Guardar</button>
                  <button className="btn btn-primary" onClick={() => showToast('Informe GF enviado al coordinador.')}>Enviar Informe GF</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className="toast"><CheckIcon /> {toast}</div>}
    </div>
  )
}

function ResumenFila({ label, value }) {
  return (
    <div className="resumen-fila">
      <span className="text-sm text-secondary resumen-label">{label}</span>
      <span className="text-sm text-primary font-medium">{value}</span>
    </div>
  )
}

const TrashIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" strokeLinecap="round" strokeLinejoin="round"/></svg>
const FolderIcon = () => <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.5" className="block-center"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const FolderOrangeIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const CheckIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>

export default InstructorCargarInforme
