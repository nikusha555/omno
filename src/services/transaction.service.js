const TransactionRepository = require('../repositories/transaction.repository')
const PspService = require('./psp.service')
const { transition } = require('../domain/transaction.stateMachine')

class TransactionService {
    constructor(db) {
        this.transactionRepository = new TransactionRepository(db)
        this.pspService = new PspService()
    }

    async createTransaction(data) {
        const { amount, currency, cardNumber } = data

        if (!amount || !currency || !cardNumber) {
            throw new Error('Amount, currency and cardNumber are required')
        }


        const transaction = await this.transactionRepository.create({
            amount,
            currency,
            status: 'CREATED'
        })


        const pspResponse = await this.pspService.createTransaction({
            amount,
            currency,
            cardNumber,
            transactionId: transaction.id
        })


        const nextState = transition(transaction.status, pspResponse.status)


        const updated = await this.transactionRepository.updateStatus(
            transaction.id,
            nextState
        )

        return {
            ...updated,
            psp: pspResponse
        }
    }
}

module.exports = TransactionService