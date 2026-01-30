const Button = ({
  variant = 'primary',
  size = 'md',
  as = 'button',
  className,
  ...props
}) => {
  const Component = as
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <Component
      className={classes}
      {...props}
    />
  )
}

export default Button
