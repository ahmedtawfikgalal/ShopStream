import BsAlert from 'react-bootstrap/Alert'

function Alert({ variant = 'danger', children }) {
  return <BsAlert variant={variant}>{children}</BsAlert>
}

export default Alert