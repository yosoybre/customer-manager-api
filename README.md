# Customer Manager - API

API REST para gestionar clientes, hecha con Node, Express, TypeScript, Prisma y SQLite.

El frontend está en: https://github.com/yosoybre/customer-manager-front

## Requisitos

- Node.js 24.15 o superior de la versión 24 (probado con v24.22.0)
- Git

No necesitas instalar SQLite ni ningún servidor de base de datos.

## Instalación y ejecución

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/yosoybre/customer-manager-api.git
cd customer-manager-api
npm install
```

### 2. Crear el archivo de variables de entorno

```bash
cp .env.example .env
```

### 3. Ejecutar las migraciones de la base de datos

```bash
npx prisma migrate dev
npx prisma generate
```

El primer comando crea la base de datos SQLite y la tabla de clientes. El segundo genera el cliente de Prisma que usa la API.

### 4. Levantar el servidor

```bash
npm run dev
```

La API queda en http://localhost:3000. Para comprobarlo, abre http://localhost:3000/health y debe responder `{"status":"ok"}`.

Deja esta terminal abierta y levanta el frontend en otra, siguiendo su README.

## Endpoints

| Método | Ruta | Acción |
|---|---|---|
| GET | /clientes | Listar |
| GET | /clientes/:id | Obtener uno |
| POST | /clientes | Crear |
| PUT | /clientes/:id | Actualizar |
| DELETE | /clientes/:id | Eliminar |

Ejemplo de body para crear o actualizar (`telefono` es opcional):

```json
{
  "nombre_completo": "Ana Pérez",
  "email": "ana@ejemplo.com",
  "telefono": "3312345678",
  "empresa": "Acme"
}
```

## Decisiones técnicas

- Capas de rutas, controlador y servicio para separar responsabilidades.
- Zod valida los datos; el email es único en la base de datos.
- Errores centralizados: 400 (datos inválidos), 404 (no existe), 409 (email repetido) y 500 (error interno).