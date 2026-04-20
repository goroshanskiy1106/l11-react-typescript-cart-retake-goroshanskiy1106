import fastify from 'fastify'
import { cart, products } from '../__fixtures__/response'

const server = fastify()

server.get('/products', async (request, reply) => {
  reply
    .header('Content-Type', 'application/json; charset=utf-8')
    .send(JSON.stringify(products))
})

server.get('/cart', (request, reply) => {
  reply
    .header('Content-Type', 'application/json; charset=utf-8')
    .send(JSON.stringify(cart))
})

server.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.log(`Server listening at ${address}`)
})
