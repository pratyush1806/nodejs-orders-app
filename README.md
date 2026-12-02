# NodeJs order API
A lightweight, production-ready REST API built with Node.js and Express to retrieve and filter customer order data.

### Prerequisites
* **Node.js** v20.6.0 or higher (for native `--env-file` and `node:test` support)
* **Docker** (optional, for containerized deployment)

### Local Setup
1. **Install dependencies:**
```
npm install

up to date, audited 86 packages in 783ms

35 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

2. **Run tests:**
```
npm test

> order-api@1.0.0 test
> node --test

▶ Order API Endpoints
  ✔ GET /api/orders - should return all orders (18.451125ms)
  ✔ GET /api/orders?status=shipped - should filter orders by status (3.310375ms)
  ✔ GET /api/orders/:id - should return a single order by ID (case-insensitive) (1.215ms)
  ✔ GET /api/orders/:id - should return 404 for a non-existent order (1.270333ms)
✔ Order API Endpoints (25.01425ms)
ℹ tests 4
ℹ suites 1
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 229.132917
```

3. **Start the server:**
```
npm start

> order-api@1.0.0 start
> node server.js

Server running on http://localhost:3000
```

### API Endpoints

| Method | Endpoint | Description | Query / Path Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Returns service health status and uptime | None |
| `GET` | `/api/orders` | Returns all orders | `?status=shipped` (optional) |
| `GET` | `/api/orders/:id` | Returns a single order by ID | `:id` (e.g., `ORD-1001`) |


### Docker Usage
1. **Build the image:**
```
docker build -t order-api:v1.0.0 .
```

2. **Run the container:**
### Run the container
```
docker run -d \
-p 3000:3000 \
--name order-api \
order-api:v1.0.0
```

