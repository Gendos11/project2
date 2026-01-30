import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import ThemeSwitch from '../components/ThemeSwitch'

const AppLayout = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main">
        <div className="topbar">
          <ThemeSwitch />
        </div>
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
