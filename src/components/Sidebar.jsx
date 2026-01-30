import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/budgets', label: 'Budgets' },
  { to: '/settings', label: 'Settings' },
]

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="logo">
          <span className="logo-mark">FT</span>
          <div>
            <strong>FinTrack</strong>
            <span>Personal finance</span>
          </div>
        </div>
      </div>
      <nav className="nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-foot">
        <p>Ready for API integration</p>
        <span className="chip">Redux Toolkit</span>
      </div>
    </aside>
  )
}

export default Sidebar
