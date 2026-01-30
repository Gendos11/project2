const Input = ({ label, id, error, className = '', ...props }) => {
  return (
    <label className={`field ${className}`} htmlFor={id}>
      {label && <span className="field-label">{label}</span>}
      <input id={id} className="field-input" {...props} />
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}

export default Input
