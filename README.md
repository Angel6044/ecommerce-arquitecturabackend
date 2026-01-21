# Ecommerce API - Sistema de Autenticación

API REST con autenticación JWT, modelo de usuario con encriptación bcryptjs y Passport.js.

## Estructura del Proyecto

```
ecommerce-api/
├── src/
│   ├── config/
│   │   ├── database.js          # Conexión MongoDB
│   │   └── passport.js          # Estrategias Passport
│   ├── models/
│   │   └── User.js              # Modelo Usuario
│   └── routes/
│       └── sessions.router.js   # Rutas autenticación
├── server.js                    # Servidor principal
├── package.json                 # Dependencias
└── README.md
```

## Qué Hace la Aplicación

Implementa un **sistema de autenticación y autorización** con:

- **Registro de usuarios**: Crea nuevos usuarios con email único y contraseña encriptada
- **Login**: Genera JWT de 24 horas válidos para autenticarse
- **Validación de usuarios**: Endpoint `/current` valida el token JWT
- **Seguridad**: Contraseñas encriptadas con bcryptjs (10 rondas)
- **Modelos**: Usuario con campos (first_name, last_name, email, age, password, cart, role)

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Servidor en: `http://localhost:8080`

## Modelo de Usuario

```javascript
{
  first_name: String,          // Requerido
  last_name: String,           // Requerido
  email: String,               // Requerido, único
  age: Number,                 // Requerido
  password: String,            // Requerido, encriptado con bcryptjs
  cart: ObjectId,              // Referencia a Cart (creado automáticamente)
  role: String,                // Default: 'user'
  createdAt: Date,
  updatedAt: Date
}
```

## Endpoints de Autenticación (/api/sessions)

### 1. Registrar usuario

**POST** `http://localhost:8080/api/sessions/register`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@example.com",
  "age": 25,
  "password": "password123"
}
```

**Respuesta (201 Created):**
```json
{
  "message": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NzY2Nzg5MWFiYzEyMzQ1Njc4OTBhYmMiLCJlbWFpbCI6Imp1YW5AZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTczNzQwMDAwMCwiZXhwIjoxNzM3NDg2NDAwfQ.abcdefghijklmnopqrstuvwxyz",
  "user": {
    "_id": "67667891abc123456789abc",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "age": 25,
    "cart": "67667891def456789012def",
    "role": "user"
  }
}
```

### 2. Iniciar sesión

**POST** `http://localhost:8080/api/sessions/login`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Respuesta (200 OK):**
```json
{
  "message": "Sesión iniciada exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NzY2Nzg5MWFiYzEyMzQ1Njc4OTBhYmMiLCJlbWFpbCI6Imp1YW5AZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTczNzQwMDAwMCwiZXhwIjoxNzM3NDg2NDAwfQ.abcdefghijklmnopqrstuvwxyz",
  "user": {
    "_id": "67667891abc123456789abc",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "role": "user"
  }
}
```

### 3. Obtener usuario actual

**GET** `http://localhost:8080/api/sessions/current`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NzY2Nzg5MWFiYzEyMzQ1Njc4OTBhYmMiLCJlbWFpbCI6Imp1YW5AZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTczNzQwMDAwMCwiZXhwIjoxNzM3NDg2NDAwfQ.abcdefghijklmnopqrstuvwxyz
Content-Type: application/json
```

**Respuesta (200 OK):**
```json
{
  "message": "Usuario validado correctamente",
  "user": {
    "_id": "67667891abc123456789abc",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "age": 25,
    "cart": {
      "_id": "67667891def456789012def",
      "products": []
    },
    "role": "user"
  }
}
```

## Resultados Esperados

✅ **Servidor ejecutándose**
```
Servidor corriendo en http://localhost:8080
Conectado a MongoDB
```

✅ **Endpoints funcionando correctamente**

- **POST** `http://localhost:8080/api/sessions/register` → **201 Created**
- **POST** `http://localhost:8080/api/sessions/login` → **200 OK**
- **GET** `http://localhost:8080/api/sessions/current` → **200 OK** (con token válido)

✅ **Validaciones implementadas**
- Email único por usuario
- Contraseña encriptada con bcryptjs (10 rondas de hashing)
- Token JWT válido por 24 horas
- Token JWT requerido en header `Authorization: Bearer <token>` para acceder a `/current`
- Estrategias Passport: LocalStrategy, JWTStrategy, CurrentStrategy

## Archivos Implementados

| Archivo | Descripción |
| ------- | ----------- |
| `src/models/User.js` | Modelo de usuario con encriptación bcryptjs |
| `src/config/passport.js` | Estrategias Passport (Local, JWT, Current) |
| `src/routes/sessions.router.js` | Endpoints register, login, current |
| `server.js` | Integración de Passport |
| `package.json` | Dependencias: bcryptjs, passport, jsonwebtoken

