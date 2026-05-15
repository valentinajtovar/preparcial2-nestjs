# Travel Plans API

API REST modular desarrollada en NestJS para la gestión de planes de viaje.
El sistema integra internamente información de países desde RestCountries API mediante una lógica de caché local en MongoDB.

------------------------------------------------------------
TECNOLOGÍAS UTILIZADAS
------------------------------------------------------------

- NestJS
- TypeScript
- MongoDB
- Mongoose
- Axios / HttpModule
- Docker
- class-validator
- class-transformer

------------------------------------------------------------
ARQUITECTURA DEL PROYECTO
------------------------------------------------------------

El proyecto está organizado modularmente siguiendo las convenciones de NestJS.

------------------------------------------------------------
COUNTRIESMODULE
------------------------------------------------------------

Módulo interno encargado de gestionar la información de países.

Este módulo NO expone rutas HTTP públicas.
Su funcionalidad solo puede ser utilizada por otros módulos mediante inyección de dependencias.

Responsabilidades:

- Consultar países por código Alpha-3.
- Revisar primero la caché local en MongoDB.
- Consumir la API externa RestCountries solo cuando el país no exista localmente.
- Persistir automáticamente la información obtenida.

Archivos principales:

src/countries/
 ├── countries.module.ts
 ├── countries.service.ts
 ├── rest-countries.provider.ts
 └── schemas/
     └── country.schema.ts

------------------------------------------------------------
TRAVELPLANSMODULE
------------------------------------------------------------

Módulo público encargado de la gestión de planes de viaje.

Responsabilidades:

- Crear planes de viaje.
- Listar planes registrados.
- Consultar planes individuales.
- Eliminar planes.
- Agregar gastos embebidos a un plan existente.
- Validar la existencia del país y del usuario antes de crear un plan.

Archivos principales:

src/travel-plans/
 ├── dto/
 │    ├── create-travel-plan.dto.ts
 │    └── create-expense.dto.ts
 ├── schemas/
 │    └── travel-plan.schema.ts
 ├── travel-plans.controller.ts
 ├── travel-plans.service.ts
 └── travel-plans.module.ts

------------------------------------------------------------
USERSMODULE
------------------------------------------------------------

Módulo encargado de la gestión de usuarios.

Responsabilidades:

- Crear usuarios.
- Consultar usuarios.
- Validar existencia de usuario antes de crear un plan de viaje.

Archivos principales:

src/users/
 ├── dto/
 │    └── create-user.dto.ts
 ├── schemas/
 │    └── user.schema.ts
 ├── users.controller.ts
 ├── users.service.ts
 └── users.module.ts

------------------------------------------------------------
MIDDLEWARE DE AUDITORÍA
------------------------------------------------------------

Se implementó un middleware global de auditoría para trazabilidad de peticiones HTTP.

Responsabilidades:

- Leer el header x-user-id.
- Registrar accesos a rutas de usuarios y planes de viaje.
- Mostrar ANONYMOUS cuando el header no está presente.

Ejemplo de log:

[User: 12345] accedió a /travel-plans - POST

o:

[User: ANONYMOUS] accedió a /users - GET

------------------------------------------------------------
GUÍA DE EJECUCIÓN
------------------------------------------------------------

1. Clonar el repositorio

git clone URL_DEL_REPOSITORIO

------------------------------------------------------------

2. Instalar dependencias

npm install

------------------------------------------------------------

3. Inicializar MongoDB con Docker

Abrir Docker Desktop y ejecutar:

docker run -d --name mongo -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=secret mongo:6.0

Si el contenedor ya existe:

docker start mongo

------------------------------------------------------------

4. Ejecutar la API

npm run start:dev

La API correrá en:

http://localhost:3000

------------------------------------------------------------
PRUEBAS EN POSTMAN
------------------------------------------------------------

CREAR USUARIO

POST http://localhost:3000/users

Body → raw → JSON

{
  "name": "Laura",
  "email": "laura@example.com"
}

------------------------------------------------------------

CREAR PLAN DE VIAJE

POST http://localhost:3000/travel-plans

Body → raw → JSON

{
  "title": "Viaje a Japón",
  "startDate": "2026-08-01",
  "endDate": "2026-08-15",
  "destinationCountryCode": "JPN",
  "userId": "ID_DEL_USUARIO"
}

------------------------------------------------------------

AGREGAR GASTO A UN PLAN

POST http://localhost:3000/travel-plans/ID_DEL_PLAN/expenses

Body → raw → JSON

{
  "description": "Tiquetes de avión",
  "amount": 1200000,
  "category": "Transporte"
}

------------------------------------------------------------

CONSULTAR TODOS LOS PLANES

GET http://localhost:3000/travel-plans

------------------------------------------------------------

CONSULTAR UN PLAN ESPECÍFICO

GET http://localhost:3000/travel-plans/ID_DEL_PLAN

------------------------------------------------------------

ELIMINAR UN PLAN

DELETE http://localhost:3000/travel-plans/ID_DEL_PLAN

------------------------------------------------------------
PRUEBA DEL MIDDLEWARE
------------------------------------------------------------

Agregar el siguiente header en Postman:

x-user-id: 12345

Esto generará logs automáticos en consola.

------------------------------------------------------------
REPORTE DE CAMBIOS
------------------------------------------------------------

Se implementó la inserción incremental de gastos utilizando un arreglo embebido (expenses) dentro del esquema TravelPlan.

Cada gasto se agrega individualmente mediante el endpoint:

POST /travel-plans/:id/expenses

La lógica fue implementada en el servicio utilizando la operación push() de JavaScript sobre el arreglo embebido del documento Mongoose:

travelPlan.expenses.push({
  description,
  amount,
  category,
});

Posteriormente, el documento actualizado se persiste utilizando:

await travelPlan.save();

Este enfoque permite mantener todos los gastos relacionados dentro del mismo documento NoSQL sin necesidad de crear colecciones adicionales para expenses.

------------------------------------------------------------
VALIDACIONES IMPLEMENTADAS
------------------------------------------------------------

Se implementaron DTOs con class-validator y class-transformer para:

- Validar strings obligatorios.
- Validar fechas ISO 8601.
- Validar códigos Alpha-3.
- Validar montos positivos en gastos.
- Limpiar espacios y transformar texto automáticamente.

------------------------------------------------------------
LÓGICA DE CACHÉ
------------------------------------------------------------

La API implementa una lógica de caché local para países:

1. El CountriesService busca primero el país en MongoDB.
2. Si el país existe localmente, retorna la información inmediatamente.
3. Si no existe:
   - consume RestCountries API,
   - transforma los datos,
   - almacena el país en MongoDB,
   - retorna el resultado.
4. Las siguientes solicitudes reutilizan la información local sin volver a consumir la API externa.

Esto reduce llamadas externas y mejora el rendimiento del sistema.