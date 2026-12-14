# customer-manager-api

# Customer Manager API

Node, Express, TypeScript, Prisma y SQLite.

## Cómo levantarlo

Requiere Node.js (versión usada: la que muestra `node -v`).

1. `npm install`
2. Copiar `.env.example` como `.env`
3. `npx prisma migrate dev`
4. `npx prisma generate`
5. `npm run dev`

La API queda en http://localhost:3000

## Endpoints

GET, POST `/clientes` · GET, PUT, DELETE `/clientes/:id`

## Decisiones

- Capas rutas, controlador y servicio para separar responsabilidades.
- Zod para validar; email único en la base de datos.
- Errores centralizados (400, 404, 409, 500).