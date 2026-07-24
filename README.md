# TeaPost ☕ — happy little teas

A small **e-commerce store for loose-leaf tea**, built as a Java skeleton with a
Spring Boot backend and a standalone frontend.

> **This repository's frontend was scaffolded by `Opencode`.**
> It is one of five sibling builds of the same TeaPost brief — each with a
> distinct, fully functional storefront. This one's look: **bright & playful — pastel palette, chunky borders, bouncy motion**

![TeaPost storefront preview](docs/frontend-preview.png)

---

## What's inside

```
teapost-opencode/
├── backend/                 # Spring Boot REST API (Java 21, Maven)
│   ├── mvnw / mvnw.cmd       # Maven wrapper — no global Maven needed
│   ├── pom.xml
│   └── src/main/java/com/teapost/
│       ├── TeaPostApplication.java
│       ├── model/           # Product, CartItem (records)
│       ├── service/         # ProductService (in-memory catalogue)
│       ├── controller/      # ProductController, CartController
│       └── config/          # CORS config
├── frontend/                # Static SPA — HTML + CSS + vanilla JS
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── docs/
    └── frontend-preview.png # rendered screenshot of the storefront
```

## Tech stack

- **Backend:** Java 21 · Spring Boot 3.3 · Spring Web · Maven (via wrapper)
- **Frontend:** Plain HTML/CSS/JavaScript — no build step, no framework
- **Storage:** in-memory catalogue (a skeleton — swap in a database when needed)

## Running it

### Backend (REST API on `:8080`)

```bash
cd backend
./mvnw spring-boot:run        # first run downloads Maven + dependencies
```

Endpoints:

| Method | Path                  | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/api/products`       | Full tea catalogue                   |
| GET    | `/api/products/{id}`  | A single product                     |
| POST   | `/api/cart/quote`     | Server-side total for a list of items|

### Frontend

The frontend talks to the API at `http://localhost:8080`, but it **also ships an
embedded copy of the catalogue**, so it works fully standalone:

```bash
cd frontend
python3 -m http.server 5173   # then open http://localhost:5173
# — or just open index.html directly in a browser
```

Features: category filtering, add-to-cart with quantity controls, a live total,
`localStorage` cart persistence, and a mock checkout.

---

## Notes

This is a **skeleton / demo** store — the catalogue is hard-coded and checkout is
simulated. It exists to show a clean, runnable starting point for a Java
e-commerce app. Frontend scaffolded by **Opencode**.
