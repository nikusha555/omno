const { transition, STATES } = require('../src/domain/transaction.stateMachine')

describe('Transaction State Machine', () => {
    test('CREATED → SUCCESS is valid', () => {
        expect(transition(STATES.CREATED, STATES.SUCCESS)).toBe(STATES.SUCCESS)
    })

    test('SUCCESS → CREATED is invalid', () => {
        expect(() => {
            transition(STATES.SUCCESS, STATES.CREATED)
        }).toThrow()
    })

    test('PENDING_3DS → FAILED is valid', () => {
        expect(transition(STATES.PENDING_3DS, STATES.FAILED)).toBe(STATES.FAILED)
    })
})