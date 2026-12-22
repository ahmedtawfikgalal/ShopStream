import BsButton from 'react-bootstrap/Button'

function Button({ variant = 'primary', type = 'button', children, ...rest }) {
  return (
    <BsButton variant={variant} type={type} {...rest}>
      {children}
    </BsButton>
  )
}

export default Button