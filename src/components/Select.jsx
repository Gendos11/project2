const Select = ({ label, id, options = [], className = '', ...props }) => {
  return (
    <label className={`field ${className}`} htmlFor={id}>
      {label && <span className="field-label">{label}</span>}
      <select id={id} className="field-input" {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default Select
