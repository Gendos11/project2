const Card = ({ title, action, children, className = '' }) => {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <header className="card-header">
          {title && <h3>{title}</h3>}
          {action}
        </header>
      )}
      <div className="card-body">{children}</div>
    </section>
  )
}

export default Card
