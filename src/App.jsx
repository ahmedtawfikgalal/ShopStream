import Button from 'react-bootstrap/Button'


//console.log(import.meta.env.VITE_API_URL)

function App() {

  return (
    <main className="p-4">
      <h1>ShopStream</h1>
      <p>
        Theme test with a <a href="#test">link</a>.
      </p>
      <Button variant="primary">Primary</Button>{' '}
      <Button variant="success">Success</Button>{' '}
      <Button variant="danger">Danger</Button>
      <Button variant="mint">Add New Product</Button>{' '}
<Button variant="danger" disabled>Disabled</Button>
    </main>
  )
}

export default App