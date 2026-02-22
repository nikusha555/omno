const fp = require('fastify-plugin')
const { Pool } = require('pg')

async function dbConnector(fastify) {
    const pool = new Pool({
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'postgres',
        database: 'payments'
    })

    fastify.decorate('db', pool)
}

module.exports = fp(dbConnector)
