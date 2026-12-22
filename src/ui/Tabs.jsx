import { useId } from 'react'
import BsTab from 'react-bootstrap/Tab'
import BsTabs from 'react-bootstrap/Tabs'

function Tabs({ items }) {
  const id = useId()

  return (
    <BsTabs id={id} defaultActiveKey={items[0].id} variant="underline" className="mb-4 border-bottom">
      {items.map((item) => (
        <BsTab key={item.id} eventKey={item.id} title={item.label}>
          {item.content}
        </BsTab>
      ))}
    </BsTabs>
  )
}

export default Tabs