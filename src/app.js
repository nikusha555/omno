const Fastify = require('fastify')
const dbPlugin = require('./plugins/db.plugin')
const transactionRoutes = require('./routes/transaction.routes')
const pspRoutes = require('./routes/psp.routes')
const webhookRoutes = require('./routes/webhook.routes')
const swagger = require('@fastify/swagger')
const swaggerUI = require('@fastify/swagger-ui')


function buildApp() {
    const app = Fastify({
        logger: true
    })

    app.register(swagger, {
        mode: 'dynamic',
        openapi: {
            info: {
                title: 'Payment Gateway API',
                description: 'PSP Integration with 3DS simulation',
                version: '1.0.0'
            }
        }
    })

    app.register(swaggerUI, {
        routePrefix: '/docs',
        exposeRoute: true
    })


    app.register(dbPlugin)
    app.register(pspRoutes)
    app.register(transactionRoutes)
    app.register(webhookRoutes)


    app.get('/health', async () => {
        return { status: 'ok' }
    })

    return app
}

module.exports = buildApp
