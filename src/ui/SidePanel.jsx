import Offcanvas from 'react-bootstrap/Offcanvas'

function SidePanel({ show, onClose, title, placement = 'start', children }) {
  return (
    <Offcanvas show={show} onHide={onClose} placement={placement}>
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>{title}</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>{children}</Offcanvas.Body>
    </Offcanvas>
  )
}

export default SidePanel