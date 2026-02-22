const buildApp = require('../src/app')
const request = require('supertest')
const TransactionRepository = require('../src/repositories/transaction.repository')

describe('Webhook Idempotency', () => {
    let app
    let transactionId

    beforeAll(async () => {
        app = buildApp()
        await app.ready()

        const repository = new TransactionRepository(app.db)

        const transaction = await repository.create({
            amount: 1000,
            currency: 'EUR',
            status: 'CREATED'
        })

        transactionId = transaction.id
    })

    afterAll(async () => {
        await app.close()
    })

    test('Duplicate webhook should not break state', async () => {
        const webhookPayload = {
            transactionId,
            status: 'SUCCESS'
        }

        const first = await request(app.server)
            .post('/webhooks/psp')
            .send(webhookPayload)

        expect(first.statusCode).toBe(200)

        const second = await request(app.server)
            .post('/webhooks/psp')
            .send(webhookPayload)

        expect(second.statusCode).toBe(200)
    })
})