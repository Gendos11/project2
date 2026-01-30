const Header = ({ title, subtitle, action }) => {
  return (
    <div className="page-header">
      <div>
        <p className="eyebrow">Finance tracker</p>
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
      {action && <div className="header-action">{action}</div>}
    </div>
  )
}

export default Header
