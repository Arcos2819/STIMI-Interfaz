import { useState } from 'react'
import InstructorDashboard from './InstructorDashboard'
import InstructorCargarInforme from './InstructorCargarInforme'
import InstructorMisInformes from './InstructorMisInformes'
import InstructorCumplimiento from './InstructorCumplimiento'
import InstructorHistorial from './InstructorHistorial'
import InstructorPlantillas from './InstructorPlantillas'
import InstructorNotificaciones from './InstructorNotificaciones'
import InstructorMiCuenta from './InstructorMiCuenta'
import { mockNotificaciones } from '../data/mockData'
import './mainInstructor.css'

// ---- SVG Icons (deben ir ANTES del array menuItems) ----
const LogoIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const DashIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
const UploadIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/></svg>
const FileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
const UserIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const ClockIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const DownloadIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round"/></svg>
const BellIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" strokeLinejoin="round"/></svg>
const UserCircleIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const LogoutIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="menu-icon"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round"/></svg>

// Array de menú DESPUÉS de los iconos para evitar error de hoisting
const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: DashIcon },
  { key: 'cargar', label: 'Cargar Informe', icon: UploadIcon },
  { key: 'informes', label: 'Mis Informes', icon: FileIcon },
  { key: 'cumplimiento', label: 'Mi Cumplimiento', icon: UserIcon },
  { key: 'historial', label: 'Historial', icon: ClockIcon },
  { key: 'plantillas', label: 'Plantillas', icon: DownloadIcon },
  { key: 'notificaciones', label: 'Notificaciones', icon: BellIcon, badge: true },
  { key: 'cuenta', label: 'Mi Cuenta', icon: UserCircleIcon },
]

function MainInstructor({ onLogout }) {
  const [active, setActive] = useState('dashboard')
  const [notifs, setNotifs] = useState(mockNotificaciones)
  const unread = notifs.filter(n => !n.leida).length

  const renderView = () => {
    switch (active) {
      case 'dashboard': return <InstructorDashboard setActive={setActive} unread={unread} />
      case 'cargar': return <InstructorCargarInforme />
      case 'informes': return <InstructorMisInformes setActive={setActive} />
      case 'cumplimiento': return <InstructorCumplimiento />
      case 'historial': return <InstructorHistorial />
      case 'plantillas': return <InstructorPlantillas />
      case 'notificaciones': return <InstructorNotificaciones notifs={notifs} setNotifs={setNotifs} />
      case 'cuenta': return <InstructorMiCuenta />
      default: return <InstructorDashboard setActive={setActive} unread={unread} />
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-icon-box">
              <LogoIcon />
            </div>
            <div>
              <div className="sidebar-title">CGDSS Yamboro</div>
              <div className="sidebar-subtitle">Portal Instructor</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-divider" />
          {menuItems.map(item => (
            <button
              key={item.key}
              className={`sidebar-item${active === item.key ? ' active' : ''}`}
              onClick={() => setActive(item.key)}
            >
              <item.icon />
              <span>{item.label}</span>
              {item.badge && unread > 0 && (
                <span className="badge-green">{unread}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-divider" />
          <button className="sidebar-item" onClick={onLogout}>
            <LogoutIcon />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        {renderView()}
      </main>
    </div>
  )
}

export default MainInstructor
