const EmptyState = ({ title, description, action }) => {
  return (
    <div className="empty-state">
      <div>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      {action && <div className="empty-action">{action}</div>}
    </div>
  )
}

export default EmptyState
