const express = require('express')
const router = express.Router()

// json 
router.get('/', (req, res) => { //'/products'
  res.json([
    { id: 1, name: "Laptop", price: 1299 },
    { id: 2, name: "Mouse", price: 50 }
  ])
})

router.get('/special', (req, res) => {
  const specialProduct={
    name: 'Coding2GO JS Course',
    price: 50
  }
  res.json(specialProduct)
})

// route for certain id
router.get('/:id', (req, res) => { //'/products/:id'
  const id = Number(req.params.id)

  const products = [
    { id: 1, name: "Laptop", price: 1299 },
    { id: 2, name: "Mouse", price: 50 }
  ]

  const requestedProduct = products.find((product) => product.id === id)
  res.json(requestedProduct)
})


router.post('/', (req, res) => {
  const {name, price} = req.body
  const newProduct = {
    name,
    price
  }
  console.log(newProduct)
  res.json({message: "New product added", product: newProduct})
})

module.exports= router