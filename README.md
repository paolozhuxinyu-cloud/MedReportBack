# Medical Report Backend

Backend API per la gestione di referti medici, sviluppato con **NestJS** (Node.js + TypeScript).

Il sistema permette a medici autenticati di gestire i propri pazienti e referti, con architettura multi-tenant (ogni medico vede solo i propri dati).

---

## Prerequisiti

- **Node.js** >= 18.x — [download](https://nodejs.org/)
- **npm** (incluso con Node.js)

Per verificare l'installazione:

```bash
node -v
npm -v
```

---

## Installazione

1. **Clonare il repository** (o estrarre l'archivio) e posizionarsi nella cartella del progetto:

```bash
cd backend-zhu
```

2. **Installare le dipendenze:**

```bash
npm install
```

3. **Configurare le variabili d'ambiente** copiando il file di esempio:

```bash
cp .env.example .env
```

Il file `.env` contiene:

| Variabile      | Descrizione                                | Valore di default         |
|----------------|--------------------------------------------|---------------------------|
| `PORT`         | Porta su cui il server resta in ascolto    | `3000`                    |
| `API_PREFIX`   | Prefisso delle rotte API                   | `api`                     |
| `CORS_ORIGINS` | Origini consentite (frontend)              | `http://localhost:5175`   |
| `JWT_SECRET`   | Chiave segreta per la firma dei token JWT  | `change-me-in-production` |
| `NODE_ENV`     | Ambiente di esecuzione                     | `development`             |

> Per l'utilizzo in locale i valori di default sono sufficienti. Modificare `CORS_ORIGINS` se il frontend gira su una porta diversa.

4. **Popolare i dati demo** (facoltativo ma consigliato per il primo avvio):

```bash
node seed.js
```

Questo script crea nella cartella `data/` gli utenti, i pazienti e i referti di esempio.

---

## Avvio del server

### Modalita sviluppo (con hot-reload)

```bash
npm run start:dev
```

### Modalita produzione

```bash
npm run build
npm run start:prod
```

Una volta avviato, il server sara raggiungibile su:

```
http://localhost:3000
```

Per verificare che il server sia attivo:

```
GET http://localhost:3000/api/health/live
```

---

## Credenziali demo

Dopo aver eseguito `node seed.js`, sono disponibili due account:

| Email                            | Password    | Ruolo  |
|----------------------------------|-------------|--------|
| `mario.rossi@medreports.it`      | `Demo1234!` | Doctor |
| `giulia.bianchi@medreports.it`   | `Demo1234!` | Doctor |

Per autenticarsi, inviare una richiesta POST:

```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "mario.rossi@medreports.it",
  "password": "Demo1234!"
}
```

La risposta contiene un `accessToken` JWT da includere nelle richieste successive nell'header:

```
Authorization: Bearer <accessToken>
```

---

## Struttura del progetto

```
backend-zhu/
├── src/
│   ├── main.ts                # Entry point dell'applicazione
│   ├── app.module.ts          # Modulo radice
│   ├── auth/                  # Autenticazione (login, JWT, guards)
│   ├── user/                  # Gestione profilo utente
│   ├── patient/               # CRUD pazienti
│   ├── report/                # CRUD referti + generazione PDF
│   ├── health/                # Endpoint di health check
│   ├── storage/               # Servizio di persistenza su file JSON
│   └── config/                # Configurazione e validazione .env
├── data/                      # File JSON usati come database
│   ├── users.json
│   ├── patients.json
│   └── reports.json
├── seed.js                    # Script per popolare i dati demo
├── .env.example               # Template variabili d'ambiente
├── package.json
├── tsconfig.json
└── nest-cli.json
```

---

## Principali endpoint API

Tutte le rotte hanno prefisso `/api`. Tranne login e health check, tutte richiedono autenticazione JWT.

### Autenticazione

| Metodo | Rotta              | Descrizione        |
|--------|--------------------|--------------------|
| POST   | `/api/auth/login`  | Login              |

### Pazienti

| Metodo | Rotta                                | Descrizione                      |
|--------|--------------------------------------|----------------------------------|
| POST   | `/api/patient/create`                | Crea un nuovo paziente           |
| GET    | `/api/patient/patients/:page`        | Lista pazienti (paginata)        |
| GET    | `/api/patient/:id`                   | Dettaglio paziente               |
| GET    | `/api/patient/search/:searchTerm`    | Ricerca pazienti                 |
| POST   | `/api/patient/update/:id`            | Aggiorna paziente                |
| DELETE | `/api/patient/delete/:id`            | Elimina paziente (soft delete)   |

### Referti

| Metodo | Rotta                                         | Descrizione                        |
|--------|-----------------------------------------------|------------------------------------|
| POST   | `/api/report/create`                          | Crea un nuovo referto              |
| GET    | `/api/report/reports/:page`                   | Lista referti (paginata)           |
| GET    | `/api/report/patient-reports/:patientId/:page`| Referti di un paziente             |
| GET    | `/api/report/recent-reports`                  | Ultimi 5 referti                   |
| GET    | `/api/report/counts`                          | Conteggio referti per stato        |
| GET    | `/api/report/pdf/:id`                         | Scarica referto in PDF             |
| GET    | `/api/report/:id`                             | Dettaglio referto                  |
| POST   | `/api/report/update/:id`                      | Aggiorna referto                   |
| DELETE | `/api/report/delete/:id`                      | Elimina referto (soft delete)      |

### Utente

| Metodo | Rotta                  | Descrizione                |
|--------|------------------------|----------------------------|
| GET    | `/api/user/userInfo`   | Info profilo utente        |
| POST   | `/api/user/updateUser` | Aggiorna profilo           |

---

## Tecnologie utilizzate

- **NestJS 10** — framework backend Node.js
- **TypeScript** — linguaggio tipizzato
- **Passport + JWT** — autenticazione stateless
- **bcrypt** — hashing delle password
- **PDFKit** — generazione referti in formato PDF
- **class-validator** — validazione dei DTO
- **Joi** — validazione delle variabili d'ambiente
- **File JSON** — persistenza dati (nessun database esterno richiesto)

---

## Note

- Il progetto non richiede alcun database esterno: i dati vengono salvati in file JSON nella cartella `data/`.
- L'architettura e multi-tenant: ogni medico accede esclusivamente ai propri pazienti e referti.
- Le eliminazioni sono di tipo "soft delete" (il record viene marcato con un timestamp, non cancellato fisicamente).
- Il rate limiting e attivo: massimo 10 richieste al minuto per endpoint (5 per il login).