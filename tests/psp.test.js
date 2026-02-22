const buildApp = require('../src/app')
const request = require('supertest')

describe('PSP Simulator Behavior', () => {
    let app

    beforeAll(async () => {
        app = buildApp()
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    test('5555 prefix → SUCCESS', async () => {
        const res = await request(app.server)
            .post('/psp/transactions')
            .send({
                cardNumber: '5555123412341234'
            })

        expect(res.statusCode).toBe(200)
        expect(res.body.status).toBe('SUCCESS')
    })

    test('4000 prefix → FAILED', async () => {
        const res = await request(app.server)
            .post('/psp/transactions')
            .send({
                cardNumber: '4000123412341234'
            })

        expect(res.statusCode).toBe(200)
        expect(res.body.status).toBe('FAILED')
    })

    test('4111 prefix → PENDING_3DS', async () => {
        const res = await request(app.server)
            .post('/psp/transactions')
            .send({
                cardNumber: '4111123412341234',
                transactionId: 'test-id'
            })

        expect(res.statusCode).toBe(200)
        expect(res.body.status).toBe('PENDING_3DS')
        expect(res.body.threeDsRedirectUrl).toContain('/psp/3ds/')
    })
})