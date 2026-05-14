# Travel Plans API

API REST modular desarrollada en NestJS para la gestión de planes de viaje.  
El sistema integra internamente información de países desde RestCountries API mediante una lógica de caché local en MongoDB.

## Tecnologías utilizadas

- NestJS
- TypeScript
- MongoDB
- Mongoose
- Axios / HttpModule
- class-validator
- class-transformer

## Arquitectura del proyecto

El proyecto está organizado en dos módulos principales:

### CountriesModule

Módulo interno encargado de gestionar la información de países.

Este módulo no expone rutas HTTP públicas. Su funcionalidad solo puede ser utilizada por otros módulos mediante inyección de dependencias.

Archivos principales:

```txt
src/countries/
 ├── countries.module.ts
 ├── countries.service.ts
 ├── rest-countries.provider.ts
 └── schemas/
     └── country.schema.ts


### Ejecución
1. Abrir docker
2. docker run -d --name mongo -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=secret mongo:6.0
3. docker start mongo
4.npm run start:dev


En POSTMAN

POST http://localhost:3000/travel-plans

raw → JSON
{
  "title": "Viaje a Colombia",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "destinationCountryCode": "COL"
}

