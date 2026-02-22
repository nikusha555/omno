const { transition } = require('../domain/transaction.stateMachine')
const TransactionRepository = require('../repositories/transaction.repository')

async function webhookRoutes(fastify) {
    const repository = new TransactionRepository(fastify.db)

    fastify.post('/webhooks/psp', {
        schema: {
            description: 'Receive PSP webhook',
            tags: ['Webhooks'],
            body: {
                type: 'object',
                required: ['transactionId', 'status'],
                properties: {
                    transactionId: { type: 'string' },
                    status: { type: 'string' },
                    final_amount: { type: 'number' }
                }
            }
        }
    }, async (request, reply) => {
        const { transactionId, final_amount, status } = request.body

        if (!transactionId || !status) {
            return reply.status(400).send({ error: 'Invalid webhook payload' })
        }

        const transaction = await repository.findById(transactionId)

        if (!transaction) {
            return reply.status(404).send({ error: 'Transaction not found' })
        }

        // 🧠 Idempotency check
        if (transaction.status === status) {
            return reply.send({ message: 'Already processed' })
        }

        // 🧠 State machine validation
        const nextState = transition(transaction.status, status)

        const updated = await repository.updateStatusAndAmount(
            transactionId,
            nextState,
            final_amount
        )

        return reply.send(updated)
    })
}

module.exports = webhookRoutes