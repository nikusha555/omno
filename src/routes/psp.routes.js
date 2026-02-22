async function pspRoutes(fastify) {
    fastify.post('/psp/transactions', {
        schema: {
            description: 'Simulate a payment gateway transaction',
            tags: ['PSP'],
            body: {
                type: 'object',
                required: ['cardNumber'],
                properties: {
                    cardNumber: { type: 'string' },
                    transactionId: { type: 'string' }
                }
            },
            response: {
                200: {
                    type: 'object'
                }
            }
        }
    }, async (request, reply) => {
        const { cardNumber, transactionId } = request.body

        if (!cardNumber) {
            return reply.status(400).send({ error: 'Card number is required' })
        }

        const prefix = cardNumber.substring(0, 4)

        // 5555 → SUCCESS
        if (prefix === '5555') {
            return {
                transactionId: 'psp_tx_success',
                status: 'SUCCESS'
            }
        }

        // 4000 → FAILED
        if (prefix === '4000') {
            return {
                transactionId: 'psp_tx_failed',
                status: 'FAILED'
            }
        }

        // 4111 → 3DS
        if (prefix === '4111') {
            return {
                transactionId,
                status: 'PENDING_3DS',
                threeDsRedirectUrl: `http://localhost:3000/psp/3ds/${transactionId}`
            }
        }

        return reply.status(400).send({ error: 'Unsupported card prefix' })
    })


    fastify.get('/psp/3ds/:transactionId', async (request, reply) => {
        const { transactionId } = request.params


        reply.send({
            message: '3DS authentication successful. Processing...',
            transactionId
        })


        setTimeout(async () => {
            await fetch('http://localhost:3000/webhooks/psp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    transactionId,
                    status: 'SUCCESS'
                })
            })
        }, 3000)
    })
}

module.exports = pspRoutes