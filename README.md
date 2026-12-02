# Proyecto Final - API REST

API REST para la gestión de productos de una tienda, desarrollada con Node.js, Express y Firebase Firestore.

## Descripción

El proyecto consiste en un servicio backend que permite administrar un catálogo de productos mediante operaciones CRUD.

La API cuenta con autenticación mediante JSON Web Tokens (JWT), conexión a Firebase Firestore y una arquitectura modular organizada en capas.

## Tecnologías

- Node.js
- Express
- Firebase Admin SDK
- Firebase Firestore
- JavaScript (ESModules)
- JSON Web Token (JWT)
- dotenv
- Git y GitHub

## Funcionalidades

- Consultar todos los productos.
- Consultar un producto por su ID.
- Crear nuevos productos.
- Actualizar productos existentes.
- Eliminar productos.
- Autenticar usuarios mediante JWT.
- Proteger las rutas de productos mediante autenticación.
- Validar los datos recibidos.
- Gestionar errores HTTP.

## Estructura del proyecto

```text
proyecto-final-api-rest/
├── config/
│   └── firebase.js
├── controllers/
│   ├── auth.controller.js
│   └── products.controller.js
├── middlewares/
│   └── auth.middleware.js
├── models/
│   └── products.model.js
├── routes/
│   ├── auth.routes.js
│   └── products.routes.js
├── services/
│   ├── auth.service.js
│   └── products.service.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/jhoongz/proyecto-final-api-rest.git
```

Ingresar al directorio:

```bash
cd proyecto-final-api-rest
```

Instalar las dependencias:

```bash
npm install
```

## Configuración

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.

Configurar las variables de entorno necesarias para:

- Puerto del servidor.
- Credenciales de autenticación.
- Secreto para la generación y validación de JWT.
- Credenciales de Firebase Admin SDK.

**Importante:** No compartir ni subir el archivo `.env` al repositorio.

## Ejecución

Iniciar el servidor:

```bash
npm run start
```

Por defecto, la API utiliza el puerto 3000, salvo que se configure otro mediante la variable `PORT`.

## Endpoints

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Autenticar usuario y obtener un JWT |

### Productos

Las siguientes rutas requieren autenticación mediante un token Bearer.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto por ID |
| POST | `/api/products/create` | Crear un producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

## Autenticación

Para acceder a las rutas de productos, primero se debe realizar una solicitud de inicio de sesión a `/auth/login`.

Una vez obtenido el token JWT, enviarlo en el encabezado de las solicitudes protegidas:

```text
Authorization: Bearer <token>
```

## Autor

- Nombre: Jonathan Antonio Gomez
- Tecnologias Principales: NodeJS, Express y Firebase.
- Proyecto Académico: API REST desarrollada como práctica integral de Back-End / NodeJS.

**Este proyecto fue creado con el objetivo de consolidar conocimientos sobre desarrollo backend moderno utilizando NodeJs y Express. Si deseas realizar mejoras o sugerencias, no dudes en abrir un Issue o realizar un Pull Request en el repositorio de GitHub.**