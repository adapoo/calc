# Fraværlator (Next.js rewrite)

Hele prosjektet er skrevet om til én Next.js-app med:

- Frontend i Next.js App Router
- API-ruter i `app/api/*`
- MySQL for brukere
- `bcrypt` hashing for passord
- cookie-basert innlogging med JWT

## 1) Installer avhengigheter

```bash
npm install
```

## 2) Miljøvariabler

Lag `.env.local` basert på `.env.example`.

```bash
copy .env.example .env.local
```

Fyll inn dine verdier.

## 3) Opprett database

```sql
CREATE DATABASE fraver_db;

USE fraver_db;

CREATE TABLE brukere (
    id INT AUTO_INCREMENT PRIMARY KEY,
    brukernavn VARCHAR(100) NOT NULL UNIQUE,
    passord VARCHAR(255) NOT NULL
);
```

## 4) Start prosjektet

```bash
npm run dev
```

Åpne `http://localhost:3000`.

## Ruter

- Side: `/`, `/about`, `/login`, `/register`, `/minside`
- API: `/api/register`, `/api/login`, `/api/logout`, `/api/me`, `/api/bruker/:brukernavn`
