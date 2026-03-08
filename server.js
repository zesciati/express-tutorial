const cors = require('cors')
const express = require('express')
const app = express();

app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from ExpressK');
})

app.get('/about', (req, res) => {
  res.send('This is the about page')
})

// json 
app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 1299 },
    { id: 2, name: "Mouse", price: 50 }
  ])
})

// route for certain id
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id)

  const products = [
    { id: 1, name: "Laptop", price: 1299 },
    { id: 2, name: "Mouse", price: 50 }
  ]

  const requestedProduct = products.find((product) => product.id === id)
  res.json(requestedProduct)
})

// simple connection BE - FE
app.get('/message', (req, res) => {

  res.json({
    message: "hello from your express back-end 😇"
  })


})

app.post('/message', (req, res) => {
  const { name, message } = req.body

  console.log('New message: ', name, message)
  res.json({ message: 'Thank you for your message' })
})

app.listen(3000, () => {
  console.log('The server is running')
})

