import BsSpinner from 'react-bootstrap/Spinner'

function Spinner() {
  return (
    <div className="text-center py-5">
      <BsSpinner role="status" aria-label="Loading" />
    </div>
  )
}

export default Spinner