import BsSelect from 'react-bootstrap/FormSelect'
import styles from './Select.module.css'

function Select({ label, value, onChange, options, stacked = false }) {
  return (
        <label className={stacked ? styles.stacked : styles.field}>
      <span>{label}</span>
      <BsSelect value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </BsSelect>
    </label>
  )
}

export default Select