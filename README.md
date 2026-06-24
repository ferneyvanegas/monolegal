# Monolegal

Sistema de gestión de recordatorios de facturas. Consulta facturas en MongoDB, notifica a clientes por email según su estado (`primerrecordatorio` → `segundorecordatorio` → `desactivado`), y permite visualizar un resumen general desde una interfaz web.

---

## Stack

| Capa       | Tecnología                                       |
| ---------- | ------------------------------------------------ |
| Backend    | Node.js + Express + TypeScript                   |
| Frontend   | Angular 18 standalone + Angular Material          |
| BD         | MongoDB + Mongoose                                |
| Email      | Nodemailer (SMTP)                                 |
| Testing    | Vitest + MongoDB Memory Server                    |
| Contenedor | Docker + docker-compose                           |

---

## Arquitectura

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│ Frontend │────▶│ Backend  │────▶│ MongoDB  │
│ :80      │     │ :3000    │     │ :27017   │
└──────────┘     └────┬─────┘     └──────────┘
                      │
                 ┌────▼─────┐
                 │ Cron Job │  (node-cron, cada 30 min)
                 └──────────┘
```

### Backend (MVC)

```
routes/  →  controllers/  →  services/  →  models/
├── invoice.routes.ts     GET  /api/invoices    → getAllInvoices
│                         GET  /api/summary     → getSummary
├── process.routes.ts     POST /api/process     → runProcess → processAllInvoices()
```

### Servicio de proceso central (`InvoiceProcessService`)

1. Consulta facturas con estado `primerrecordatorio` o `segundorecordatorio`
2. Envía email según el estado actual
3. Actualiza el estado al siguiente en la cadena:
   - `primerrecordatorio` → `segundorecordatorio`
   - `segundorecordatorio` → `desactivado`

### Ejecución

- **Manual**: botón "Ejecutar Proceso" en el Dashboard
- **Automática**: cron job configurable vía `CRON_SCHEDULE`

### Frontend

- **Dashboard** (`/`): tarjetas con conteo de facturas por estado + botón de proceso
- **Facturas** (`/invoices`): tabla con búsqueda, paginación y badges de estado

---

## Decisiones técnicas

### Monorepo con `backend/` + `frontend/`
Separación clara entre API y UI, con `docker-compose.yml` en la raíz para orquestación.

### TypeScript strict mode, sin `any`
Tipado estricto en todo el proyecto. Se usa `unknown` + type guards donde es necesario.

### MongoDB Memory Server para tests
Los tests de integración usan una base de datos MongoDB en memoria real (no mockeada), lo que garantiza que las consultas y agregaciones funcionan contra un motor real.

### Transporter lazy de Nodemailer
El transporter SMTP se crea bajo demanda, no al cargar el módulo. Esto permite que los tests funcionen sin SMTP real (usan `jsonTransport` automáticamente en modo test).

### Atomicidad en el proceso
Si falla el envío del email, el estado de la factura **no se actualiza**. Esto evita estados inconsistentes (factura actualizada sin notificación al cliente).

### Mapa de transiciones explícito
Las transiciones de estado se definen en un `Record<InvoiceStatus, InvoiceStatus | null>` en lugar de condicionales, lo que hace el código declarativo y fácil de extender.

---

## Despliegue

### Requisitos

- Docker + docker-compose

### Pasos

```bash
# 1. Clonar
git clone <repo-url> monolegal
cd monolegal

# 2. Variables de entorno
cp .env.example .env
# Editar .env con credenciales SMTP reales

# 3. Build e iniciar
docker-compose up --build

# 4. Poblar base de datos con datos de prueba
docker-compose exec backend node dist/seed.js

# 5. Abrir en navegador
# http://localhost
```

### Desarrollo local sin Docker

```bash
# Backend
cd backend
pnpm install
pnpm seed
pnpm dev

# Frontend (otra terminal)
cd frontend
pnpm install
pnpm start
# Abrir http://localhost:4200
```

### Tests

```bash
cd backend
pnpm test          # Una vez
pnpm test:watch    # Modo watch
pnpm test:coverage # Con cobertura
```

### Variables de entorno

| Variable          | Descripción                | Default                          |
| ----------------- | -------------------------- | -------------------------------- |
| `MONGODB_URI`     | URI de MongoDB             | `mongodb://localhost:27017/monolegal` |
| `PORT`            | Puerto del backend         | `3000`                           |
| `SMTP_HOST`       | Host SMTP                  | —                                |
| `SMTP_PORT`       | Puerto SMTP                | `587`                            |
| `SMTP_USER`       | Usuario SMTP               | —                                |
| `SMTP_PASS`       | Contraseña SMTP            | —                                |
| `EMAIL_FROM`      | Dirección remitente        | `noreply@monolegal.com`          |
| `CRON_SCHEDULE`   | Expresión cron             | `*/30 * * * *`                   |

---

## Endpoints

| Método | Ruta             | Descripción                          |
| ------ | ---------------- | ------------------------------------ |
| GET    | `/api/invoices`  | Lista todas las facturas con cliente |
| GET    | `/api/summary`   | Resumen de facturas agrupadas por estado |
| POST   | `/api/process`   | Ejecuta el proceso de revisión       |

---

## Modelo de datos

### Client

```json
{
  "name": "María García",
  "email": "maria@example.com"
}
```

### Invoice

```json
{
  "clientId": "ObjectId(Client)",
  "amount": 1500,
  "dueDate": "2026-06-09T00:00:00Z",
  "status": "primerrecordatorio | segundorecordatorio | desactivado | pagada"
}
```

---

## Flujo del proceso

```
Estado inicial           Email enviado                Estado final
──────────────────────────────────────────────────────────────
primerrecordatorio  ──▶  "Pasó a segundo            segundorecordatorio
                          recordatorio"

segundorecordatorio ──▶  "Será desactivado           desactivado
                          por falta de pago"
```
