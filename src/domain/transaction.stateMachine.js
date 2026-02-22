const STATES = {
    CREATED: 'CREATED',
    PENDING_3DS: 'PENDING_3DS',
    SUCCESS: 'SUCCESS',
    FAILED: 'FAILED'
}

const allowedTransitions = {
    CREATED: [STATES.SUCCESS, STATES.FAILED, STATES.PENDING_3DS],
    PENDING_3DS: [STATES.SUCCESS, STATES.FAILED],
    SUCCESS: [],
    FAILED: []
}

function canTransition(from, to) {
    return allowedTransitions[from]?.includes(to)
}

function transition(from, to) {
    if (!canTransition(from, to)) {
        throw new Error(`Invalid state transition from ${from} to ${to}`)
    }
    return to
}

module.exports = {
    STATES,
    transition
}