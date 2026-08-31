# Movies REST API - Node.js, Express & MongoDB

API RESTful completa para la gestión y persistencia de un catálogo de películas, implementando operaciones CRUD y persistencia en base de datos NoSQL con MongoDB.

---

## Objetivo del Proyecto

El propósito de este desarrollo fue profundizar en la creación de servicios backend estructurados y el manejo de bases de datos no relacionales:
- Construir una arquitectura de endpoints bajo los estándares RESTful.
- Conectar una aplicación Node.js/Express con una base de datos MongoDB local.
- Realizar operaciones de creación, lectura, actualización y eliminación de documentos.
- Probar y documentar el flujo de peticiones y respuestas HTTP mediante Postman.

---

## Tecnologías Utilizadas

- **Node.js:** Entorno de ejecución para el servidor.
- **Express.js:** Framework backend para la definición y enrutamiento de endpoints.
- **MongoDB:** Base de datos NoSQL basada en documentos JSON/BSON.
- **Mongoose / MongoDB Native Driver:** Modelado y manipulación de datos.
- **Postman:** Validación y testeo integral de las operaciones HTTP.

---

## Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/movies` (o `/pelis`) | Obtiene el listado completo de películas registradas |
| `POST` | `/movies` | Añade una nueva película a la base de datos |
| `PUT` | `/movies/:id` | Actualiza la información de una película existente |
| `DELETE` | `/movies/:id` | Elimina una película por su identificador |

---

## Pruebas y Validación (Postman & Database)

### 1. Conexión activa con MongoDB (Localhost)
![MongoDB Localhost](MongoDB%20-%20localhost%20active.jpg)

### 2. Consulta de películas (GET)
![GET Postman](GET-%20postman.jpg)

### 3. Inserción de nueva película (POST)
![POST Postman](POST%20-%20postman.jpg)

### 4. Actualización de registros (PUT)
![PUT Postman](PUT%20-%20postman.jpg)

### 5. Eliminación de registros (DELETE)
![DELETE Postman](DELETE%20-%20postman.jpg)

---

## Instalación y Ejecución

1. Clona el repositorio en tu máquina:
   ```bash
   git clone https://github.com/TamezeDev/proyecto-5-mongo_pelis.git
   ```
2. Accede a la carpeta del proyecto e instala las dependencias:
   ```bash
   cd proyecto-5-mongo_pelis
   npm install
   ```
3. Asegúrate de tener tu servicio de MongoDB activo localmente.
4. Inicia el servidor:
   ```bash
   nodemon index.js
   ```
