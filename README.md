# Payment Gateway API

PSP Integration with 3DS simulation built using Fastify and PostgreSQL.

This project simulates a payment gateway that integrates with a Payment Service Provider (PSP), including support for 3DS flow and asynchronous webhook processing.

---

## 🚀 Features

- Create payment transactions
- PSP simulator with:
  - SUCCESS
  - FAILED
  - PENDING_3DS
- 3DS redirection simulation
- Asynchronous webhook handling
- Idempotent webhook processing
- Transaction state machine
- PostgreSQL persistence
- Automated tests
- Swagger (OpenAPI) documentation

---

## 🏗 Architecture Overview

The application follows a layered architecture:

### 1. Routes
Responsible only for handling HTTP requests and responses.

### 2. Services
Contain business logic and orchestration (PSP call, state transition logic).

### 3. Repository
Handles database interaction (PostgreSQL).

### 4. Domain (State Machine)
Centralized state transition logic to enforce valid transaction lifecycle.

---

## 🔄 Transaction Lifecycle

Supported states:

- `CREATED`
- `PENDING_3DS`
- `SUCCESS`
- `FAILED`

Valid transitions are enforced via a state machine:


CREATED → SUCCESS
CREATED → FAILED
CREATED → PENDING_3DS
PENDING_3DS → SUCCESS
PENDING_3DS → FAILED


Invalid transitions are rejected.

---

## 💳 3DS Flow

1. Client calls `POST /transactions`
2. If card prefix is `4111`:
   - Transaction becomes `PENDING_3DS`
   - Response contains `threeDsRedirectUrl`
3. Client opens `/psp/3ds/:transactionId`
4. After a delay, PSP sends webhook
5. Transaction is updated to `SUCCESS` or `FAILED`

---

## 🔁 Idempotency

Webhook processing ensures:

- Duplicate webhook calls do not break state
- If status is already processed, it is ignored
- State transitions are validated

---

## 📦 Tech Stack

- Node.js
- Fastify
- PostgreSQL (Docker)
- Jest (Testing)
- Supertest (API testing)
- Swagger / OpenAPI

---

## 🐳 Running with Docker

Start PostgreSQL:

```bash
docker compose up -d
▶ Running the Application
npm install
npm run dev

Server runs at:

http://localhost:3000
📖 Swagger Documentation

Open:

http://localhost:3000/docs
🧪 Running Tests
npm test

Included tests:

State machine transitions

Webhook idempotency

PSP simulator behavior

📬 Example Requests
Create Transaction (Success)
curl -X POST http://localhost:3000/transactions \
-H "Content-Type: application/json" \
-d '{"amount":1000,"currency":"EUR","cardNumber":"5555123412341234"}'
Create Transaction (3DS)
curl -X POST http://localhost:3000/transactions \
-H "Content-Type: application/json" \
-d '{"amount":1000,"currency":"EUR","cardNumber":"4111123412341234"}'
🧠 Design Decisions

State Machine ensures strict lifecycle control.

Service Layer isolates business logic from routes.

Repository Pattern abstracts database operations.

Webhook Idempotency protects against duplicate external callbacks.

3DS simulation implemented using delayed webhook for realistic async behavior.