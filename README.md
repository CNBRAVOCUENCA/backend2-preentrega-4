# TechMeet API — Pre-entrega 4: Autenticación centralizada con Passport.js

API backend para una **plataforma de meetups de tecnología**: personas organizadoras publican meetups, charlas y workshops, y las personas usuarias se inscriben. Proyecto del curso Programación Backend II (Coderhouse).

## Temática

Meetups de tecnología. Los roles del sistema son:

- **admin**: gestiona usuarios, eventos e inscripciones.
- **organizer**: comunidad o persona que crea y administra sus meetups.
- **user**: asistente que consulta meetups y se inscribe.

## Tecnologías

- Node.js (ESM)
- Express
- MongoDB Atlas + Mongoose
- dotenv
- bcrypt
- jsonwebtoken (JWT)
- cookie-parser
- Passport.js (passport-local, passport-jwt)

## Instalación

```bash
git clone <url-de-este-repo>
cd <carpeta-del-repo>
npm install
```

## Variables de entorno

Copiá `.env.example` como `.env` y completá los valores. El archivo `.env` no se sube al repositorio.

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 8080) |
| `NODE_ENV` | `development` o `production` (en producción la cookie se marca `secure`) |
| `MONGO_URL` | Cadena de conexión de MongoDB Atlas |
| `JWT_SECRET` | Clave para firmar los JWT |
| `JWT_EXPIRES_IN` | Duración del token, por ejemplo `1h` |

## Cómo ejecutar

```bash
npm start      # modo normal
npm run dev    # se reinicia solo al guardar cambios
```

El servidor queda en `http://localhost:8080` (o el puerto configurado).

## Estructura de carpetas

Cada capa tiene una sola responsabilidad: **ruta → controller → service → repository → DAO → modelo**.

```
src/
├── app.js                 # configura Express y monta las rutas
├── server.js              # conecta a MongoDB y levanta el servidor
├── config/                # env.js, db.js, passport.config.js (estrategias)
├── routes/                # health, events, sessions
├── controllers/           # reciben la request y responden
├── services/              # lógica de negocio
├── repositories/          # intermediario entre services y DAO
├── dao/                   # acceso a datos con Mongoose
├── models/                # User y Event
├── middlewares/           # passport.middleware.js, auth.middleware.js, errores
└── utils/                 # hash.js (bcrypt), jwt.js, validators.js, user.dto.js, httpError.js
```

## Rutas disponibles

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/health` | Estado del servidor | Pública |
| GET | `/api/events` | Lista los eventos publicados | Pública |
| POST | `/api/sessions/register` | Registra un usuario | Pública |
| POST | `/api/sessions/login` | Inicia sesión y setea la cookie `currentUser` | Pública |
| GET | `/api/sessions/current` | Devuelve el usuario logueado | Autenticado |
| POST | `/api/sessions/logout` | Cierra sesión (borra la cookie) | Pública |

## Ejemplos de request y response

**GET /api/health** → `200`
```json
{ "status": "ok", "message": "Servidor activo", "timestamp": "2026-12-11T16:00:00.000Z" }
```

**GET /api/events** → `200`
```json
{ "status": "success", "payload": [] }
```

**POST /api/sessions/register**

Campos que espera el body: `first_name`, `last_name`, `email` (formato válido) y `password` (mínimo 8 caracteres). El campo `role` se ignora: todos los registros públicos son `user`.

```json
{ "first_name": "Ana", "last_name": "Paz", "email": "  ANA@Mail.com ", "password": "12345678" }
```
`201` (email normalizado, sin password):
```json
{ "status": "success", "message": "Usuario registrado",
  "payload": { "id": "6b1c...", "first_name": "Ana", "last_name": "Paz", "email": "ana@mail.com", "role": "user" } }
```
`400` campos faltantes o email inválido:
```json
{ "status": "error", "message": "El email no tiene un formato válido" }
```
`409` email ya registrado:
```json
{ "status": "error", "message": "El email ya está registrado" }
```
La contraseña se guarda hasheada con bcrypt (`utils/hash.js`) y nunca se devuelve.

**POST /api/sessions/login**
```json
{ "email": "ana@mail.com", "password": "12345678" }
```
`200` + cookie `currentUser` (httpOnly, sameSite lax, 1 hora, secure solo en producción):
```json
{ "status": "success", "message": "Login exitoso", "payload": { "id": "6b1c...", "first_name": "Ana", "last_name": "Paz", "email": "ana@mail.com", "role": "user" } }
```
`401` (mismo mensaje si falla el email o la contraseña):
```json
{ "status": "error", "message": "Credenciales inválidas" }
```

**GET /api/sessions/current** (con la cookie) → `200`
```json
{ "status": "success", "payload": { "id": "6b1c...", "email": "ana@mail.com", "role": "user" } }
```
Sin cookie, o con token manipulado o vencido → `401`
```json
{ "status": "error", "message": "No autenticado: iniciá sesión" }
```

**POST /api/sessions/logout** → `200`
```json
{ "status": "success", "message": "Sesión cerrada" }
```
El JWT lleva solo `{ id, email, role }` y se firma con `JWT_SECRET`.

## Estrategias de Passport

Todas las estrategias están en `src/config/passport.config.js`. `app.js` solo inicializa Passport.

| Estrategia | Tipo | Qué hace |
|---|---|---|
| `register` | passport-local | Valida los datos, normaliza el email, rechaza duplicados, hashea con bcrypt y crea el usuario con rol `user` |
| `login` | passport-local | Busca el usuario por email y compara la contraseña con bcrypt. Si falla responde "Credenciales inválidas" |
| `current` | passport-jwt | Lee el JWT de la cookie `currentUser`, lo verifica y deja `{ id, email, role }` en `req.user` |

El JWT y la cookie los genera el **controller** de login, no la estrategia. El logout no pasa por Passport.

**Preparado para providers externos:** para sumar Google o GitHub se agrega una función con la nueva estrategia en `passport.config.js` y se registra en `initializePassport()`, sin tocar `app.js`.

## Casos probados

- `GET /api/health` responde 200
- Registro exitoso (201, sin password)
- Campos faltantes (400)
- Email con formato inválido (400)
- Email ya registrado (409)
- La contraseña queda hasheada en la base
- Registro → login → /current (200) → logout → /current (401)
- Login con email inexistente (401) y con contraseña incorrecta (401), mismo mensaje
- /current sin cookie y con token manipulado (401)
