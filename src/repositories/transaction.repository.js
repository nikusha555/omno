const { randomUUID } = require('crypto')

class TransactionRepository {
    constructor(db) {
        this.db = db
    }

    async create({ amount, currency, status }) {
        const id = randomUUID()

        const query = `
      INSERT INTO transactions (id, amount, currency, status)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `

        const values = [id, amount, currency, status]

        const { rows } = await this.db.query(query, values)

        return rows[0]
    }

    async findById(id) {
        const query = `SELECT * FROM transactions WHERE id = $1`
        const { rows } = await this.db.query(query, [id])
        return rows[0]
    }

    async updateStatus(id, status) {
        const query = `
      UPDATE transactions
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `
        const { rows } = await this.db.query(query, [status, id])
        return rows[0]
    }

    async updateStatusAndAmount(id, status, amount) {
        const query = `
    UPDATE transactions
    SET status = $1,
        amount = COALESCE($2, amount),
        updated_at = NOW()
    WHERE id = $3
    RETURNING *
  `

        const { rows } = await this.db.query(query, [status, amount, id])
        return rows[0]
    }
}

module.exports = TransactionRepository