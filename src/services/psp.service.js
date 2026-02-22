class PspService {
    async createTransaction(payload) {
        const response = await fetch('http://localhost:3000/psp/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        if (!response.ok) {
            throw new Error('PSP request failed')
        }

        return await response.json()
    }
}

module.exports = PspService