import { MdAdd, MdRemove } from 'react-icons/md'
import styles from './QuantityStepper.module.css'

function QuantityStepper({ value, onChange, max }) {
  return (
    <div className={styles.stepper}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <MdRemove />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <MdAdd />
      </button>
    </div>
  )
}

export default QuantityStepper