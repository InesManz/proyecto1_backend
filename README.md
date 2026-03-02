# Proyecto 1 - Backend

Backend con Node.js, Express y MongoDB para gestión de usuarios e items, con autenticación JWT, control de roles y subida de imágenes a Cloudinary.

## Tecnologías

- Node.js
- Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Bcrypt
- Multer + Cloudinary (`multer-storage-cloudinary`)

## Requisitos cumplidos

- Mínimo 2 modelos: `User` e `Item`
- Relación entre colecciones: `User.relatedItems` (array de referencias a `Item`)
- Roles y permisos: `user` y `admin` con middleware de auth
- Registro con imagen obligatoria usando Cloudinary
- Eliminación de imagen en Cloudinary al borrar usuario
- Prevención de duplicados en array relacionado con `$addToSet`
- Seed de items
- CRUD completo de `users` e `items`

## Estructura

```txt
src/
  config/
    db.js
    cloudinary.js
  controllers/
    auth.controller.js
    users.controller.js
    items.controller.js
  middlewares/
    auth.js
    isAdmin.js
    upload.js
  models/
    User.js
    Item.js
  routes/
    auth.routes.js
    users.routes.js
    items.routes.js
  seed/
    seedItems.js
  app.js
  server.js
```

## Instalación

```bash
npm install
```

## Variables de entorno (`.env`)

Ejemplo:

```env
MONGO_URI=mongodb://127.0.0.1:27017/proyecto1
PORT=3000
JWT_SECRET=super_secret_key

CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

Nota: en este proyecto académico se puede subir `.env` al repositorio si así lo pide la rúbrica.

## Ejecutar proyecto

```bash
npm run dev
```

## Seed

Carga datos en la colección `items`:

```bash
npm run seed
```

## Endpoints

Base URL: `http://localhost:3000`

### Auth

- `POST /api/auth/register`  
  `form-data` obligatorio: `name`, `email`, `password`, `image`
- `POST /api/auth/login`  
  `body`: `email`, `password`

### Users

- `GET /api/users` (admin)
- `GET /api/users/:id` (admin o dueño)
- `PUT /api/users/:id` (admin o dueño)
- `PATCH /api/users/:id/role` (admin)
- `PATCH /api/users/:id/items/:itemId` (admin o dueño, sin duplicados)
- `DELETE /api/users/:id` (admin o dueño)

### Items

- `GET /api/items`
- `GET /api/items/:id`
- `POST /api/items` (admin)
- `PUT /api/items/:id` (admin)
- `DELETE /api/items/:id` (admin)

## Reglas de negocio implementadas

- Usuarios nuevos se crean con `role: "user"`.
- El cambio de rol solo lo puede hacer un admin.
- Un usuario normal no puede cambiar roles.
- Un usuario puede eliminar su propia cuenta.
- Un admin puede eliminar cualquier cuenta.
- Al eliminar usuario se elimina su imagen de Cloudinary.
- El array relacionado `relatedItems` no duplica elementos y conserva los anteriores.
