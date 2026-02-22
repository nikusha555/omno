const TransactionService = require('../services/transaction.service')

async function transactionRoutes(fastify) {
  const transactionService = new TransactionService(fastify.db)

  fastify.post('/transactions', {
    schema: {
      description: 'Create a new transaction',
      tags: ['Transactions'],
      body: {
        type: 'object',
        required: ['amount', 'currency', 'cardNumber'],
        properties: {
          amount: { type: 'number' },
          currency: { type: 'string' },
          cardNumber: { type: 'string' }
        }
      },
      response: {
        200: {
          type: 'object'
        }
      }
    }
  }, async (request, reply) => {
    try {
      const transaction = await transactionService.createTransaction(request.body)
      return transaction
    } catch (err) {
      reply.status(400).send({ error: err.message })
    }
  })
}

module.exports = transactionRoutes