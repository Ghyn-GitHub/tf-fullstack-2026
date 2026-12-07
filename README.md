<div align="center">

<img src="client/public/favicon.svg" alt="Logo de Argos" width="96" />

# Argos

**Gestión del mantenimiento de ascensores: edificios, equipos, técnicos, órdenes de trabajo y partes de revisión en una sola aplicación.**

[**Ver demo**](https://argos-app-prod.onrender.com) · [**API**](https://argos-api-prod.onrender.com/api/health) · [**Documentación Swagger**](https://argos-api-prod.onrender.com/api/docs)

<br />

<table>
  <tr>
    <td align="center">
      <strong>Frontend</strong><br />
      <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
      <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
      <img src="https://img.shields.io/badge/React_Router-8-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 8" />
      <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>Backend</strong><br />
      <img src="https://img.shields.io/badge/Node.js-24-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 24" />
      <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
      <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
      <img src="https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger OpenAPI 3" />
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>Datos</strong><br />
      <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
      <img src="https://img.shields.io/badge/Sequelize-6-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white" alt="Sequelize 6" />
      <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
      <img src="https://img.shields.io/badge/Mongoose-9-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose 9" />
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>Testing y despliegue</strong><br />
      <img src="https://img.shields.io/badge/Jest-30-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest 30" />
      <img src="https://img.shields.io/badge/Vitest-5-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest 5" />
      <img src="https://img.shields.io/badge/Render-Deploy-46E3B7?style=for-the-badge&logo=render&logoColor=black" alt="Render" />
    </td>
  </tr>
</table>

</div>

---

## Índice

1. [Sobre el proyecto](#sobre-el-proyecto)
2. [Demo en vivo](#demo-en-vivo)
3. [Funcionalidades](#funcionalidades)
4. [Guía de uso](#guía-de-uso)
5. [Stack tecnológico](#stack-tecnológico)
6. [Arquitectura](#arquitectura)
7. [Modelo de datos](#modelo-de-datos)
8. [Estructura del proyecto](#estructura-del-proyecto)
9. [Puesta en marcha en local](#puesta-en-marcha-en-local)
10. [Scripts disponibles](#scripts-disponibles)
11. [API REST](#api-rest)
12. [Autenticación y roles](#autenticación-y-roles)
13. [Validaciones](#validaciones)
14. [Testing](#testing)
15. [Accesibilidad y responsive](#accesibilidad-y-responsive)
16. [Entornos y despliegue](#entornos-y-despliegue)
17. [Metodología de trabajo](#metodología-de-trabajo)
18. [Requisitos del proyecto](#requisitos-del-proyecto)
19. [Estado del proyecto y próximos pasos](#estado-del-proyecto-y-próximos-pasos)
20. [Autor](#autor)

---

## Sobre el proyecto

### El problema

Muchas empresas de mantenimiento de ascensores siguen organizando sus revisiones con papel, WhatsApp y hojas de Excel. La oficina no sabe a simple vista qué revisiones están pendientes o atrasadas, los partes se pierden o llegan incompletos, y consultar el historial de un ascensor concreto supone buscar entre carpetas y mensajes.

### La solución

**Argos** centraliza todo el ciclo de trabajo en una sola aplicación web:

1. La oficina da de alta los **edificios** y sus **ascensores**, y gestiona la plantilla de **técnicos**.
2. Para cada ascensor crea una **orden de trabajo**, que puede ser preventiva o por avería, con su fecha programada, y se la asigna a un técnico.
3. La orden avanza por sus estados: **pendiente → en curso → completada**.
4. Al cerrarla se registra el **parte de revisión**, una checklist **adaptada al trabajo**: una revisión preventiva de un ascensor eléctrico no tiene las mismas comprobaciones que la de uno hidráulico, y una avería tiene su propio formulario.
5. Todo queda en el **historial del ascensor**, y un **panel de control** resume el trabajo del mes y avisa de las órdenes que necesitan atención.

### Para quién es

Para la **oficina técnica** de una empresa mantenedora de ascensores: el administrador que planifica, asigna y controla el trabajo. En esta versión solo el administrador accede a la aplicación. Los técnicos existen como personal asignable a las órdenes, y su acceso propio desde el móvil es una de las [ampliaciones previstas](#estado-del-proyecto-y-próximos-pasos).

### Por qué dos bases de datos

Argos combina **PostgreSQL** y **MongoDB**, y cada una se usa para lo que mejor hace:

- **PostgreSQL** guarda los datos estructurados y relacionados entre sí: usuarios, edificios, ascensores y órdenes de trabajo. Ahí importan las relaciones y la integridad.
- **MongoDB** guarda las **plantillas de checklist** y los **partes**. Cada plantilla tiene campos distintos (sí/no, números, texto, opciones), y cada parte guarda una copia de la plantilla con la que se rellenó. Así, aunque una plantilla cambie en el futuro, los partes antiguos se siguen leyendo tal como se registraron.

> Más detalle en [Modelo de datos](#modelo-de-datos).

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Demo en vivo

La aplicación está desplegada en Render y se puede probar sin instalar nada:

| Servicio                          | URL                                            |
| --------------------------------- | ---------------------------------------------- |
| Aplicación web (React)            | https://argos-app-prod.onrender.com            |
| API REST (Express)                | https://argos-api-prod.onrender.com/api        |
| Documentación de la API (Swagger) | https://argos-api-prod.onrender.com/api/docs   |
| Estado de la API                  | https://argos-api-prod.onrender.com/api/health |

### Credenciales de prueba

| Rol           | Email             | Contraseña                 |
| ------------- | ----------------- | -------------------------- |
| Administrador | `admin@argos.com` | `BORzYjVZ24GuB-Mwexx_N2Ei` |

La base de datos de la demo es de pruebas y se rellena con datos de ejemplo mediante el [seed](#puesta-en-marcha-en-local): edificios, ascensores, técnicos, órdenes en distintos estados y partes ya registrados. Puedes crear, editar y borrar con libertad.

> [!NOTE]
> El backend está en el plan gratuito de Render, que **suspende el servicio tras un rato sin uso**. La primera petición puede tardar unos segundos mientras arranca. Si el login tarda la primera vez, espera un momento y vuelve a intentarlo.

> [!TIP]
> Para probar en Swagger los endpoints protegidos, haz primero `POST /api/auth/login` con las credenciales de arriba, copia el `token` de la respuesta y pégalo en el botón **Authorize**.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Funcionalidades

### Acceso

- Inicio de sesión con email y contraseña, con autenticación **JWT**.
- Todas las pantallas están protegidas: sin sesión, la aplicación redirige al login.
- La sesión se conserva al recargar la página, hasta que se cierra o caduca el token.

### Panel de control

- **Resumen** con cuatro indicadores: órdenes pendientes, en curso, vencidas y completadas este mes.
- **Órdenes que requieren atención:** averías abiertas y órdenes cuya fecha programada ya ha pasado, ordenadas de la más antigua a la más reciente.

### Edificios

- Listado paginado con **búsqueda** por nombre o dirección y **ordenación**.
- Alta, edición y borrado. Cada edificio guarda su dirección, código postal y una persona de contacto con su teléfono.
- **Ficha del edificio** con todos sus ascensores. Desde ahí se añaden ascensores nuevos y se crean órdenes para cada uno.

### Ascensores

- Listado general paginado con búsqueda por código y **filtro por tipo** (eléctrico o hidráulico).
- Alta, edición y borrado desde la ficha de su edificio. Cada ascensor guarda su código, tipo, fabricante y modelo.
- **Historial del ascensor:** ficha del equipo y todas sus órdenes, cada una con su parte o con el aviso "Sin parte".

### Técnicos

- Listado paginado con búsqueda por nombre o email y **filtro por estado** (activo o inactivo).
- Alta, edición, activación o desactivación y borrado.

### Órdenes de trabajo

- Se crean desde el ascensor. Pueden ser **preventivas o por avería**, y llevan fecha programada, descripción y técnico asignado.
- Listado paginado con **filtros** por estado, por tipo y solo vencidas, y con orden por fecha.
- **Ciclo de vida:** pendiente → en curso → completada. La ficha de la orden solo muestra las acciones posibles en cada estado (iniciar, editar, registrar parte, eliminar).

### Partes de revisión

- Al registrar el parte, la aplicación carga la **checklist que corresponde** a la orden:
  - Preventiva de ascensor **eléctrico**: su propia plantilla.
  - Preventiva de ascensor **hidráulico**: otra plantilla distinta.
  - **Avería**: una plantilla común para cualquier ascensor.
- El formulario se genera a partir de la plantilla, con campos de sí/no, número, texto u opciones, algunos obligatorios. Además admite observaciones libres.
- Al guardar el parte, la orden pasa automáticamente a **completada**.
- El parte queda visible en la ficha de la orden y en el historial del ascensor.

### Reglas de negocio

La API protege la coherencia de los datos con estas reglas, y la interfaz muestra un mensaje claro cuando se incumple alguna:

| Regla                                                                                          | Motivo                                                    |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| No se puede borrar un edificio que tiene ascensores                                            | Evita dejar ascensores sin edificio                       |
| No se puede borrar un ascensor que tiene órdenes                                               | Conserva su historial                                     |
| No se puede borrar un técnico con órdenes, solo desactivarlo                                   | Las órdenes antiguas siguen mostrando quién las hizo      |
| No se puede desactivar un técnico con órdenes pendientes o en curso                            | Ninguna orden abierta se queda sin técnico disponible     |
| Una orden solo se puede iniciar si está pendiente y tiene un técnico activo asignado           | Nadie empieza un trabajo sin responsable                  |
| Solo se pueden borrar órdenes pendientes                                                       | El trabajo empezado o terminado no desaparece             |
| Una orden completada ya no se puede modificar                                                  | El parte registrado no se puede alterar después           |
| El parte solo se registra en órdenes en curso, y sus respuestas se validan contra la plantilla | No hay partes incompletos ni con datos de otro formulario |

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Guía de uso

Este recorrido sigue el ciclo completo de una orden de trabajo, desde que se crea hasta que su parte queda en el historial del ascensor. Puedes seguirlo en la [demo](#demo-en-vivo) con las credenciales de prueba.

### 1. Iniciar sesión

Entra con el email y la contraseña del administrador. Si los datos no tienen un formato válido, el formulario avisa antes de enviarlos. Si son incorrectos, muestra el error que devuelve la API.

![Pantalla de inicio de sesión](docs/screenshots/01-login.png)

### 2. Revisar el panel de control

Es la pantalla de inicio. Los cuatro indicadores dan una foto rápida del trabajo, y la tabla de abajo muestra las órdenes que requieren atención: averías abiertas y órdenes vencidas. Desde el menú superior se llega a **Órdenes**, **Edificios**, **Ascensores** y **Técnicos**.

![Panel de control con indicadores y órdenes que requieren atención](docs/screenshots/02-dashboard.png)

### 3. Buscar un edificio

En **Edificios** puedes buscar por nombre o dirección, ordenar el listado y moverte entre páginas. Con **Nuevo edificio** das de alta uno nuevo.

![Listado de edificios con búsqueda y paginación](docs/screenshots/03-buildings.png)

### 4. Abrir la ficha del edificio

La ficha muestra los datos del edificio y la lista de sus ascensores. Desde aquí puedes añadir un ascensor, editarlo o borrarlo, y crear una **nueva orden** para cualquiera de ellos. Al pulsar el código de un ascensor se abre su historial.

![Ficha de un edificio con sus ascensores](docs/screenshots/04-building-detail.png)

### 5. Crear una orden de trabajo

Elige si es **preventiva** o **avería**, la fecha programada, una descripción y el técnico. Solo aparecen los técnicos activos. La orden se crea en estado **pendiente**.

![Formulario de nueva orden de trabajo](docs/screenshots/05-order-new.png)

### 6. Gestionar la orden

La ficha de la orden muestra solo las acciones posibles en su estado:

- **Pendiente:** iniciar (si tiene técnico asignado), editar o eliminar.
- **En curso:** registrar el parte o editar.
- **Completada:** solo consulta, con el parte incluido.

![Ficha de una orden pendiente con sus acciones](docs/screenshots/06-order-detail.png)

### 7. Registrar el parte

Con la orden en curso, **Registrar parte** abre la checklist que corresponde a su tipo y al tipo de ascensor. Los campos obligatorios están marcados, y se pueden añadir observaciones. Al guardar, la orden pasa a **completada**.

![Formulario del parte de revisión generado a partir de la plantilla](docs/screenshots/07-report-form.png)

### 8. Consultar la orden completada

La orden muestra ahora el parte registrado: la plantilla usada, la fecha y cada respuesta. Ya no se puede modificar.

![Orden completada con su parte de revisión](docs/screenshots/08-order-completed.png)

### 9. Ver el historial del ascensor

El historial reúne la ficha del ascensor y todas sus órdenes, con su parte o el aviso "Sin parte". Desde aquí también se puede crear una nueva orden.

![Historial de órdenes de un ascensor](docs/screenshots/09-elevator-history.png)

<details>
<summary><strong>Más pantallas</strong></summary>

<br />

**Listado de órdenes con filtros** por estado, tipo y vencidas, y orden por fecha:

![Listado de órdenes con filtros](docs/screenshots/10-orders.png)

**Gestión de técnicos** con búsqueda y filtro por estado:

![Listado de técnicos](docs/screenshots/11-technicians.png)

**Confirmación antes de borrar.** Si la API rechaza el borrado por una regla de negocio, el diálogo muestra el motivo:

![Diálogo de confirmación de borrado con mensaje de error](docs/screenshots/12-delete-dialog.png)

</details>

### En el móvil

La aplicación está diseñada _mobile-first_: el menú se recoge en un botón de hamburguesa, y las tablas se desplazan en horizontal sin romper la página.

<p align="center">
  <img src="docs/screenshots/mobile-dashboard.png" alt="Panel de control en el móvil" width="30%" />
  &nbsp;
  <img src="docs/screenshots/mobile-menu.png" alt="Menú desplegable en el móvil" width="30%" />
  &nbsp;
  <img src="docs/screenshots/mobile-report.png" alt="Formulario del parte en el móvil" width="30%" />
</p>

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Stack tecnológico

Aplicación **full stack en JavaScript**: React en el cliente, Express en el servidor, y dos bases de datos (una relacional y otra documental), cada una con su ORM u ODM.

### Frontend

| Tecnología                              | Versión | Para qué se usa                                                                                    |
| --------------------------------------- | ------- | -------------------------------------------------------------------------------------------------- |
| [React](https://react.dev)              | 19.3    | Interfaz basada en componentes, hooks y Context para la sesión                                     |
| [Vite](https://vite.dev)                | 8.4     | Servidor de desarrollo y build de producción                                                       |
| [React Router](https://reactrouter.com) | 8.5     | Enrutamiento, rutas protegidas y filtros guardados en la URL                                       |
| [Tailwind CSS](https://tailwindcss.com) | 4.3     | Estilos _mobile-first_ con clases de utilidad. Su capa base (Preflight) hace de `reset.css`        |
| Fetch API                               | nativa  | Peticiones HTTP a la API, centralizadas en un único cliente (`services/api.js`) que añade el token |

### Backend

| Tecnología                                                                                                             | Versión   | Para qué se usa                                                     |
| ---------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------- |
| [Node.js](https://nodejs.org)                                                                                          | 24        | Entorno de ejecución del servidor                                   |
| [Express](https://expressjs.com)                                                                                       | 5.3       | API REST: rutas, controladores y middlewares                        |
| [Sequelize](https://sequelize.org)                                                                                     | 6.37      | ORM para PostgreSQL: modelos, relaciones y validaciones             |
| [Mongoose](https://mongoosejs.com)                                                                                     | 9.13      | ODM para MongoDB: esquemas de plantillas y partes                   |
| [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)                                                             | 9.0       | Firma y verificación de los tokens JWT                              |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js)                                                                       | 3.0       | Hash de contraseñas                                                 |
| [cors](https://github.com/expressjs/cors)                                                                              | 2.8       | Solo admite peticiones del dominio del cliente                      |
| [dotenv](https://github.com/motdotla/dotenv)                                                                           | 18.0      | Carga de variables de entorno desde `.env`                          |
| [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) + [js-yaml](https://github.com/nodeca/js-yaml) | 5.0 / 5.5 | Documentación interactiva de la API a partir de `docs/openapi.yaml` |

### Bases de datos

| Tecnología                               | Qué guarda                                                                        |
| ---------------------------------------- | --------------------------------------------------------------------------------- |
| [PostgreSQL](https://www.postgresql.org) | Usuarios, edificios, ascensores y órdenes de trabajo: datos relacionados entre sí |
| [MongoDB](https://www.mongodb.com)       | Plantillas de checklist y partes de revisión: documentos con estructura variable  |

### Testing

| Tecnología                                     | Versión                                     | Dónde                                                              |
| ---------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| [Jest](https://jestjs.io)                      | 30.5                                        | Backend: tests unitarios de las utilidades                         |
| [Vitest](https://vitest.dev)                   | 5.1                                         | Frontend: ejecutor de tests integrado con Vite                     |
| [Testing Library](https://testing-library.com) | React 16.3 · user-event 14.6 · jest-dom 8.0 | Frontend: tests de componentes desde el punto de vista del usuario |
| [jsdom](https://github.com/jsdom/jsdom)        | 31.0                                        | Frontend: simula el navegador en los tests                         |

### Herramientas de desarrollo

| Herramienta                                               | Para qué se usa                                                 |
| --------------------------------------------------------- | --------------------------------------------------------------- |
| [nodemon](https://nodemon.io)                             | Reinicia el servidor al guardar cambios                         |
| [ESLint](https://eslint.org)                              | Análisis estático del cliente, con las reglas de hooks de React |
| [Prettier](https://prettier.io)                           | Formato de código común en todo el repositorio                  |
| [Git](https://git-scm.com) + [GitHub](https://github.com) | Control de versiones con ramas por funcionalidad                |
| [Trello](https://trello.com)                              | Tablero Scrum del proyecto                                      |
| [Render](https://render.com)                              | Despliegue del cliente y la API                                 |

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Arquitectura

### Vista general

Argos sigue una arquitectura **cliente-servidor** con el frontend y el backend separados. Cada parte se despliega por su cuenta y se comunican solo por HTTP con JSON.

```mermaid
flowchart LR
    U(["Usuario<br/>navegador o móvil"])

    subgraph RENDER["Render"]
        FE["Cliente React<br/>Static Site"]
        BE["API Express<br/>Web Service"]
    end

    PG[("PostgreSQL<br/>Supabase")]
    MG[("MongoDB<br/>MongoDB Atlas")]

    U -->|"HTTPS"| FE
    FE -->|"fetch + JSON<br/>Authorization: Bearer JWT"| BE
    BE -->|"Sequelize"| PG
    BE -->|"Mongoose"| MG
```

| Pieza         | Alojamiento          | Qué hace                                                                                                   |
| ------------- | -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Cliente React | Render (Static Site) | Sirve la aplicación ya compilada por Vite. Todo el enrutamiento ocurre en el navegador                     |
| API Express   | Render (Web Service) | Recibe las peticiones, comprueba el token, aplica las reglas de negocio y habla con las dos bases de datos |
| PostgreSQL    | Supabase             | Usuarios, edificios, ascensores y órdenes de trabajo                                                       |
| MongoDB       | MongoDB Atlas        | Plantillas de checklist y partes de revisión                                                               |

### Backend: la API por dentro

La API está organizada por capas, al estilo **MVC sin vistas**: las rutas reciben la petición, los middlewares la filtran, los controladores aplican la lógica y los modelos hablan con la base de datos. La "vista" es la respuesta JSON.

```mermaid
flowchart TD
    REQ(["Petición HTTP"]) --> APP["app.js<br/>cors · express.json"]
    APP --> ROUTES["routes/<br/>una ruta por recurso"]
    ROUTES --> AUTH{"auth.middleware<br/>requireAdmin"}
    AUTH -->|"token válido"| CTRL["controllers/<br/>lógica y reglas de negocio"]
    CTRL --> UTILS["utils/<br/>paginación · validación · fechas"]
    CTRL --> SQL["models/sql<br/>Sequelize"]
    CTRL --> MONGO["models/mongo<br/>Mongoose"]
    SQL --> PG[("PostgreSQL")]
    MONGO --> MG[("MongoDB")]
    CTRL -->|"res.json()"| RES(["Respuesta JSON"])

    AUTH -.->|"401 / 403"| ERR["error.middleware<br/>errores a JSON"]
    CTRL -.->|"throw HttpError<br/>o error de validación"| ERR
    ERR -.-> RES
```

| Capa          | Carpeta                      | Responsabilidad                                                                                                                                               |
| ------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entrada       | `server.js`, `app.js`        | Conecta las dos bases de datos antes de abrir el puerto, y registra CORS, el parser de JSON, las rutas y Swagger                                              |
| Rutas         | `routes/`                    | Asocian cada método y URL a su controlador, y protegen el recurso con `requireAdmin`                                                                          |
| Middlewares   | `middlewares/`               | `requireAdmin` verifica el JWT y que el usuario siga activo y sea administrador. `error.middleware` convierte cualquier error en una respuesta JSON coherente |
| Controladores | `controllers/`               | Leen la petición, aplican las reglas de negocio y construyen la respuesta                                                                                     |
| Modelos       | `models/sql`, `models/mongo` | Definen tablas, relaciones, esquemas y validaciones                                                                                                           |
| Utilidades    | `utils/`                     | Funciones puras y reutilizables: paginación, validación de respuestas del parte, fechas, tokens…                                                              |
| Configuración | `config/`                    | Conexión a PostgreSQL y a MongoDB                                                                                                                             |

**Gestión de errores centralizada.** Express 5 captura por sí solo los errores de las funciones `async`, así que los controladores no necesitan `try/catch`: cuando algo no cuadra lanzan un `HttpError(409, 'mensaje')`. El middleware de errores lo traduce todo a un formato único `{ message, errors? }`, tanto esos errores propios como los de validación de Sequelize y Mongoose, los duplicados o los identificadores mal formados. Los errores inesperados devuelven un 500 genérico y no exponen detalles internos.

### Frontend: el cliente por dentro

```mermaid
flowchart TD
    MAIN["main.jsx<br/>BrowserRouter · AuthProvider"] --> APPR["App.jsx<br/>definición de rutas"]
    APPR --> LOGIN["LoginPage"]
    APPR --> PROT{"ProtectedRoute<br/>¿hay sesión?"}
    PROT -->|"sí"| LAYOUT["Layout<br/>Header · main"]
    PROT -.->|"no"| LOGIN
    LAYOUT --> PAGES["pages/<br/>una por pantalla"]
    PAGES --> COMP["components/<br/>formularios · tablas · ui"]
    PAGES --> HOOKS["hooks/<br/>useList · useFetch · useAuth"]
    HOOKS --> SERV["services/<br/>un servicio por recurso"]
    SERV --> API["services/api.js<br/>apiFetch"]
    API -->|"HTTP + JWT"| BACK(["API Express"])
```

| Capa        | Carpeta               | Responsabilidad                                                                                                                                                  |
| ----------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Arranque    | `main.jsx`, `App.jsx` | Monta el router y el contexto de sesión, y define las rutas públicas y protegidas                                                                                |
| Sesión      | `context/`            | `AuthProvider` guarda el usuario, hace login y logout, y recupera la sesión al recargar                                                                          |
| Páginas     | `pages/`              | Una por pantalla. Cargan los datos, gestionan la navegación y deciden qué mostrar                                                                                |
| Componentes | `components/`         | Piezas presentacionales que reciben datos por props y avisan por callbacks. `ui/` reúne las genéricas: `FormField`, `SelectField`, `Pagination`, `ConfirmDialog` |
| Hooks       | `hooks/`              | `useList` gestiona los listados paginados con filtros en la URL, `useFetch` carga un recurso y `useAuth` da acceso a la sesión                                   |
| Servicios   | `services/`           | Una función por endpoint. `api.js` centraliza `fetch`: añade el token, convierte el JSON y cierra la sesión si la API responde 401                               |
| Utilidades  | `utils/`              | Validadores (las mismas regex que el backend), formato de fechas y textos de estados y tipos                                                                     |

### Ejemplo de flujo completo: registrar un parte

Esta operación recorre todas las capas y usa **las dos bases de datos** en la misma petición:

```mermaid
sequenceDiagram
    autonumber
    actor A as Administrador
    participant R as React<br/>ReportForm
    participant S as orders.service<br/>apiFetch
    participant M as requireAdmin
    participant C as reports.controller
    participant P as PostgreSQL
    participant G as MongoDB

    A->>R: Rellena la checklist y pulsa "Registrar parte"
    R->>S: registerReport(id, { answers, notes })
    S->>M: POST /api/work-orders/:id/report<br/>Authorization: Bearer JWT
    M->>P: Verifica el token y busca el usuario
    P-->>M: Admin activo
    M->>C: next()
    C->>P: Busca la orden con su ascensor
    P-->>C: Orden "en curso", ascensor eléctrico
    C->>G: Busca la plantilla (preventiva + eléctrico, última versión)
    G-->>C: Plantilla con sus campos
    C->>C: validateAnswers(campos, respuestas)
    C->>G: Guarda el parte con una copia de la plantilla
    C->>P: Marca la orden como completada
    C-->>S: 201 Created
    S-->>R: Datos del parte
    R-->>A: Vuelve a la orden, ya completada y con su parte
```

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Modelo de datos

Los datos se reparten entre **4 tablas en PostgreSQL** y **2 colecciones en MongoDB**. En el diagrama, las líneas continuas son relaciones dentro de una misma base de datos, y las discontinuas son enlaces **entre las dos bases**, que mantiene la propia API.

```mermaid
erDiagram
    BUILDINGS ||--o{ ELEVATORS : "tiene"
    ELEVATORS ||--o{ WORK_ORDERS : "tiene"
    USERS |o--o{ WORK_ORDERS : "técnico asignado"
    CHECKLIST_TEMPLATES ||--o{ REPORTS : "plantilla usada"
    WORK_ORDERS ||..o| REPORTS : "workOrderId"
    USERS ||..o{ REPORTS : "registeredBy"

    BUILDINGS {
        int id PK
        varchar name
        varchar address
        varchar postal_code "5 dígitos, CP español"
        varchar contact_name
        varchar contact_phone "9 dígitos"
        timestamp created_at
        timestamp updated_at
    }

    ELEVATORS {
        int id PK
        int building_id FK
        varchar code UK "ASC-0000"
        enum type "electric | hydraulic"
        varchar manufacturer
        varchar model
        timestamp created_at
        timestamp updated_at
    }

    USERS {
        int id PK
        varchar name
        varchar email UK
        varchar password_hash "solo admin"
        enum role "admin | technician"
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    WORK_ORDERS {
        int id PK
        int elevator_id FK
        int technician_id FK "opcional"
        enum type "preventive | breakdown"
        enum status "pending | in_progress | completed"
        date scheduled_date
        text description
        timestamp completed_at "solo si completed"
        timestamp created_at
        timestamp updated_at
    }

    CHECKLIST_TEMPLATES {
        ObjectId _id PK
        string name
        string workType "preventive | breakdown"
        string elevatorType "solo preventivas"
        number version
        array fields "key, label, type, required, options"
        date createdAt
        date updatedAt
    }

    REPORTS {
        ObjectId _id PK
        number workOrderId UK "id de la orden en PostgreSQL"
        number registeredBy "id del usuario en PostgreSQL"
        ObjectId templateId FK
        object templateSnapshot "copia de la plantilla"
        object answers
        string notes "máx. 1000 caracteres"
        date submittedAt
    }
```

### PostgreSQL: los datos relacionales

| Relación                    | Tipo            | Al borrar                                                              |
| --------------------------- | --------------- | ---------------------------------------------------------------------- |
| Edificio → Ascensores       | 1 : N           | `RESTRICT`: un edificio con ascensores no se puede borrar              |
| Ascensor → Órdenes          | 1 : N           | `RESTRICT`: un ascensor con órdenes no se puede borrar                 |
| Técnico (usuario) → Órdenes | 1 : N, opcional | `RESTRICT`: un técnico con órdenes no se puede borrar, solo desactivar |

Además de las restricciones de la base de datos, los modelos de Sequelize validan cada registro antes de guardarlo:

- **Formato de los campos:** código de ascensor `ASC-0000`, código postal español, teléfono de 9 dígitos, email válido. Todo con regex. Más detalle en [Validaciones](#validaciones).
- **Coherencia de la orden:** una orden que ya no está pendiente debe tener técnico, y `completed_at` solo existe si la orden está completada.
- **Usuarios:** administradores y técnicos comparten la tabla `users` y se distinguen por `role`. Un administrador tiene que tener contraseña, y un técnico no la necesita porque no inicia sesión. El hash de la contraseña **nunca sale de la API**, porque el modelo lo excluye por defecto de todas las consultas. Los emails se guardan siempre en minúsculas y sin espacios.

### MongoDB: plantillas y partes

Cada **plantilla de checklist** define los campos que hay que rellenar. Hay una para cada combinación de trabajo: preventiva de ascensor eléctrico, preventiva de ascensor hidráulico y avería.

<details>
<summary><strong>Ejemplo de plantilla</strong> (<code>checklist_templates</code>)</summary>

```json
{
  "_id": "6751c0f2a1b2c3d4e5f60001",
  "name": "Preventivo eléctrico",
  "workType": "preventive",
  "elevatorType": "electric",
  "version": 1,
  "fields": [
    {
      "key": "brakes",
      "label": "Estado del freno",
      "type": "select",
      "required": true,
      "options": ["Correcto", "Ajustado", "Requiere sustitución"]
    },
    {
      "key": "doors",
      "label": "¿Las puertas funcionan bien?",
      "type": "boolean",
      "required": true
    },
    {
      "key": "emergencyLight",
      "label": "¿Funciona la luz de emergencia?",
      "type": "boolean",
      "required": true
    },
    {
      "key": "motorTemperature",
      "label": "Temperatura del motor (°C)",
      "type": "number",
      "required": false
    }
  ]
}
```

</details>

Cada **parte** guarda las respuestas de una orden concreta, junto con una copia de la plantilla con la que se rellenó.

<details>
<summary><strong>Ejemplo de parte</strong> (<code>reports</code>)</summary>

```json
{
  "_id": "6751c3a8a1b2c3d4e5f60042",
  "workOrderId": 17,
  "registeredBy": 1,
  "templateId": "6751c0f2a1b2c3d4e5f60001",
  "templateSnapshot": {
    "name": "Preventivo eléctrico",
    "version": 1,
    "fields": ["… los mismos campos de la plantilla …"]
  },
  "answers": {
    "brakes": "Ajustado",
    "doors": true,
    "emergencyLight": true,
    "motorTemperature": 52
  },
  "notes": "Freno con holgura ajustado. Puertas y luz de emergencia verificadas. Próxima revisión en enero.",
  "submittedAt": "2026-12-07T12:09:00.000Z"
}
```

</details>

### Decisiones de diseño

- **Por qué MongoDB para los partes.** Cada plantilla tiene campos distintos, en número y en tipo. En SQL eso obligaría a una tabla genérica de "pregunta-respuesta" o a una columna JSON. En MongoDB cada parte es un documento con exactamente las respuestas que le corresponden.
- **Copia de la plantilla en cada parte.** Si mañana se añade un campo a la plantilla, los partes antiguos se siguen mostrando tal como se rellenaron, porque llevan su propia copia de los campos.
- **Plantillas versionadas.** Un índice único sobre `workType + elevatorType + version` impide duplicados, y al registrar un parte la API usa siempre la **última versión** de la plantilla que corresponde.
- **Un parte por orden.** `workOrderId` es único en `reports`. Si un intento anterior llegó a guardar el parte pero falló al completar la orden, al reintentar se reutiliza ese parte en lugar de crear otro.
- **Integridad entre las dos bases.** No puede haber claves foráneas entre PostgreSQL y MongoDB, así que la API las sustituye: solo registra un parte para una orden que existe y está en curso, y valida cada respuesta contra los campos de la plantilla (tipo, obligatoriedad y opciones permitidas).
- **Borrar con cuidado.** `RESTRICT` en todas las relaciones, junto con las comprobaciones previas de los controladores, que devuelven un 409 con un mensaje claro, garantiza que nunca queden registros huérfanos ni historiales incompletos.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Estructura del proyecto

El repositorio es un **monorepo** con dos proyectos independientes, cada uno con su `package.json`, sus dependencias y su despliegue:

```
tf-fullstack-2026/
├── client/              # Frontend: React + Vite + Tailwind
├── server/              # Backend: API REST con Express
├── docs/screenshots/    # Capturas usadas en este README
├── .prettierrc          # Formato de código común a los dos proyectos
├── REQUISITOS.md        # Enunciado del proyecto final
└── README.md
```

<details>
<summary><strong>Ver la estructura completa de <code>client/</code></strong></summary>

```
client/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/              # Componentes reutilizables, agrupados por entidad
│   │   ├── auth/                # LoginForm (+ su test)
│   │   ├── buildings/           # BuildingForm
│   │   ├── dashboard/           # SummaryCard
│   │   ├── elevators/           # ElevatorForm
│   │   ├── layout/              # Header, Layout, ProtectedRoute
│   │   ├── orders/              # OrderForm, OrderStatusBadge, ReportForm, ReportDetails
│   │   ├── technicians/         # TechnicianForm
│   │   └── ui/                  # Piezas genéricas: FormField, SelectField, Pagination, ConfirmDialog
│   ├── context/                 # AuthContext + AuthProvider (sesión)
│   ├── hooks/                   # useAuth, useFetch, useList
│   ├── pages/                   # Una página por pantalla
│   │   ├── buildings/           # Listado, detalle, alta y edición
│   │   ├── elevators/           # Listado, alta, edición e historial
│   │   ├── orders/              # Listado, detalle, alta, edición y parte
│   │   ├── technicians/         # Listado, alta y edición
│   │   ├── DashboardPage.jsx
│   │   └── LoginPage.jsx
│   ├── services/                # api.js (cliente HTTP) + un servicio por recurso
│   ├── test/                    # setup.js de Vitest
│   ├── utils/                   # validators, dates, forms, labels
│   ├── App.jsx                  # Definición de rutas
│   ├── index.css                # Tailwind + estilos base (foco visible)
│   └── main.jsx                 # Punto de entrada
├── .env.example                 # Variables de entorno necesarias
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js               # Vite + Tailwind + configuración de Vitest
```

</details>

<details>
<summary><strong>Ver la estructura completa de <code>server/</code></strong></summary>

```
server/
├── config/
│   ├── mongoDB.js               # Conexión a MongoDB (Mongoose)
│   └── sqlDB.js                 # Conexión a PostgreSQL (Sequelize)
├── controllers/                 # Lógica de cada recurso
│   ├── auth.controller.js
│   ├── buildings.controller.js
│   ├── dashboard.controller.js
│   ├── elevators.controller.js
│   ├── health.controller.js
│   ├── reports.controller.js
│   ├── technicians.controller.js
│   └── workOrders.controller.js
├── docs/
│   └── openapi.yaml             # Especificación OpenAPI 3 que sirve Swagger
├── middlewares/
│   ├── auth.middleware.js       # requireAdmin: verifica el JWT
│   └── error.middleware.js      # 404 y gestión centralizada de errores
├── models/
│   ├── mongo/                   # ChecklistTemplate, Report
│   └── sql/                     # Building, Elevator, User, WorkOrder + relaciones (index.js)
├── routes/                      # Una ruta por recurso, montadas en /api
├── seed/
│   ├── data.js                  # Datos de ejemplo
│   └── seed.js                  # Vacía y rellena las dos bases de datos
├── tests/                       # Tests unitarios con Jest
├── utils/                       # HttpError, paginación, fechas, token, validateAnswers…
├── .env.example                 # Variables de entorno necesarias
├── app.js                       # Configuración de Express (middlewares, rutas, Swagger)
├── package.json
└── server.js                    # Punto de entrada: conecta las bases de datos y arranca
```

</details>

**Convenciones de nombres:**

- **Backend:** `recurso.capa.js` (`buildings.controller.js`, `buildings.routes.js`), así se ve de un vistazo a qué capa pertenece cada archivo.
- **Frontend:** componentes y páginas en `PascalCase.jsx`, hooks con el prefijo `use`, y servicios como `recurso.service.js`.
- El código está en inglés, y los textos de la interfaz y los mensajes de la API en español.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Puesta en marcha en local

### Requisitos previos

- [Node.js](https://nodejs.org) **22.22 o superior** (desarrollado con Node.js 24) y npm. Los tests del cliente usan jsdom, que no funciona en versiones anteriores.
- [Git](https://git-scm.com).
- Una base de datos **PostgreSQL** accesible por SSL, por ejemplo un proyecto gratuito de [Supabase](https://supabase.com).
- Una base de datos **MongoDB**, por ejemplo un clúster gratuito de [MongoDB Atlas](https://www.mongodb.com/atlas).

> [!IMPORTANT]
> La conexión a PostgreSQL exige SSL (`config/sqlDB.js`), así que un PostgreSQL local sin SSL no funcionará tal cual. Lo más sencillo es usar un proyecto de Supabase **distinto del de producción**.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Ghyn-GitHub/tf-fullstack-2026.git
cd tf-fullstack-2026
```

### 2. Configurar las variables de entorno

Cada proyecto tiene su `.env.example`. Cópialo como `.env` y rellénalo:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

<details open>
<summary><strong><code>server/.env</code></strong></summary>

```env
PORT=3000
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/argos
DATABASE_URL=postgresql://usuario:contraseña@host:5432/postgres

SEED_ADMIN_EMAIL=admin@argos.com
SEED_ADMIN_PASSWORD=una-contraseña-de-12-o-más-caracteres

JWT_SECRET=un-secreto-largo-y-aleatorio
JWT_EXPIRES_IN=8h
```

| Variable              | Obligatoria  | Descripción                                                                  |
| --------------------- | ------------ | ---------------------------------------------------------------------------- |
| `PORT`                | No           | Puerto de la API. Por defecto, `3000`                                        |
| `CLIENT_URL`          | Sí           | Origen del cliente. CORS solo acepta peticiones desde esta URL               |
| `MONGO_URI`           | Sí           | Cadena de conexión de MongoDB. En Atlas: _Connect → Drivers_                 |
| `DATABASE_URL`        | Sí           | Cadena de conexión de PostgreSQL. En Supabase: _Connect → Connection string_ |
| `SEED_ADMIN_EMAIL`    | Para el seed | Email del administrador que crea el seed                                     |
| `SEED_ADMIN_PASSWORD` | Para el seed | Contraseña del administrador, de **al menos 12 caracteres**                  |
| `JWT_SECRET`          | Sí           | Clave con la que se firman los tokens                                        |
| `JWT_EXPIRES_IN`      | No           | Duración de la sesión. Por defecto, `8h`                                     |

Para generar un `JWT_SECRET` seguro:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

</details>

<details open>
<summary><strong><code>client/.env</code></strong></summary>

```env
VITE_API_URL=http://localhost:3000/api
```

| Variable       | Descripción                                                                        |
| -------------- | ---------------------------------------------------------------------------------- |
| `VITE_API_URL` | URL base de la API, terminada en `/api`. Vite la incrusta en el código al compilar |

</details>

> [!CAUTION]
> Los archivos `.env` contienen credenciales y **no se suben al repositorio**: están en el `.gitignore`. Solo se versionan los `.env.example`, sin valores reales.

### 3. Instalar las dependencias

Cada proyecto se instala por separado:

```bash
cd server && npm install
cd ../client && npm install
```

### 4. Crear las tablas y cargar los datos de ejemplo

Desde `server/`:

```bash
npm run seed:reset
```

El seed crea las tablas de PostgreSQL y los índices de MongoDB, y carga los datos de ejemplo: el administrador del `.env`, 5 técnicos (uno inactivo), 6 edificios, 9 ascensores, las 3 plantillas de checklist y órdenes en todos los estados, algunas ya con su parte.

> [!WARNING]
> `seed:reset` **borra todos los datos** de las dos bases de datos antes de cargar los de ejemplo. No lo ejecutes contra una base de datos con información que quieras conservar.

### 5. Arrancar la aplicación

Hacen falta dos terminales, una para cada proyecto:

```bash
# Terminal 1: API
cd server
npm run dev
```

```bash
# Terminal 2: cliente
cd client
npm run dev
```

| Servicio         | URL                              |
| ---------------- | -------------------------------- |
| Aplicación web   | http://localhost:5173            |
| API              | http://localhost:3000/api        |
| Swagger          | http://localhost:3000/api/docs   |
| Estado de la API | http://localhost:3000/api/health |

Entra en http://localhost:5173 con el `SEED_ADMIN_EMAIL` y el `SEED_ADMIN_PASSWORD` que pusiste en `server/.env`.

<details>
<summary><strong>Problemas frecuentes</strong></summary>

<br />

| Síntoma                                                        | Causa probable                                                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Falta la variable DATABASE_URL` (o `MONGO_URI`, `JWT_SECRET`) | No existe `server/.env` o le falta esa variable                                      |
| `No se pudo iniciar el servidor` al conectar a PostgreSQL      | La cadena de conexión es incorrecta, o la base de datos no acepta SSL                |
| Error de MongoDB al arrancar                                   | En Atlas, tu IP no está en _Network Access_                                          |
| Errores de "relation does not exist"                           | No se ha ejecutado el seed, que es quien crea las tablas                             |
| El login falla con un error de red o de CORS                   | `VITE_API_URL` no apunta a la API, o `CLIENT_URL` no coincide con la URL del cliente |
| `SEED_ADMIN_PASSWORD necesita al menos 12 caracteres`          | La contraseña del administrador es demasiado corta                                   |

</details>

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Scripts disponibles

Cada proyecto tiene sus propios scripts. Se ejecutan con `npm run <script>` desde su carpeta (`npm start` y `npm test` no necesitan `run`).

### Backend (`server/`)

| Script               | Comando             | Qué hace                                                                       |
| -------------------- | ------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`        | `nodemon server.js` | Arranca la API en modo desarrollo y la reinicia al guardar cambios             |
| `npm start`          | `node server.js`    | Arranca la API en modo producción. Es el que usa Render                        |
| `npm run seed:reset` | `node seed/seed.js` | **Borra** las dos bases de datos, crea las tablas y carga los datos de ejemplo |
| `npm test`           | `jest`              | Ejecuta los tests unitarios del backend                                        |

### Frontend (`client/`)

| Script            | Comando        | Qué hace                                                                            |
| ----------------- | -------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`     | `vite`         | Arranca el servidor de desarrollo en http://localhost:5173, con recarga en caliente |
| `npm run build`   | `vite build`   | Genera la versión de producción en `dist/`. Es el que usa Render                    |
| `npm run preview` | `vite preview` | Sirve en local el contenido de `dist/` para probar la build antes de desplegar      |
| `npm run lint`    | `eslint .`     | Analiza el código con ESLint                                                        |
| `npm test`        | `vitest run`   | Ejecuta los tests del frontend una sola vez                                         |

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## API REST

La API tiene **29 endpoints**, documentados con OpenAPI 3, y se pueden probar desde el navegador en **[Swagger](https://argos-api-prod.onrender.com/api/docs)**.

|                   |                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------- |
| **URL base**      | `https://argos-api-prod.onrender.com/api` (en local, `http://localhost:3000/api`)         |
| **Formato**       | JSON en las peticiones y en las respuestas                                                |
| **Autenticación** | Cabecera `Authorization: Bearer <token>`, en todos los endpoints salvo `login` y `health` |

### Documentación interactiva con Swagger

La especificación completa está escrita a mano en OpenAPI 3 (`server/docs/openapi.yaml`) y se sirve con Swagger UI en **[`/api/docs`](https://argos-api-prod.onrender.com/api/docs)**. Para cada endpoint documenta sus parámetros, el cuerpo de la petición, las respuestas posibles y ejemplos, y permite probarlo desde el navegador.

![Swagger UI con los endpoints de la API agrupados por recurso](docs/screenshots/swagger-overview.png)

Para probar un endpoint protegido: haz `POST /auth/login` con las [credenciales de prueba](#credenciales-de-prueba), copia el `token`, pulsa **Authorize**, pégalo y usa **Try it out** en cualquier endpoint.

![Petición de prueba desde Swagger con su respuesta 200](docs/screenshots/swagger-try-it-out.png)

### Endpoints

<details open>
<summary><strong>Sistema y autenticación</strong></summary>

| Método | Ruta          | Descripción                                            | Auth |
| ------ | ------------- | ------------------------------------------------------ | :--: |
| `GET`  | `/health`     | Comprueba que la API está en marcha                    |  No  |
| `POST` | `/auth/login` | Inicia sesión y devuelve el token y el usuario         |  No  |
| `GET`  | `/auth/me`    | Devuelve el usuario de la sesión actual                |  Sí  |
| `GET`  | `/dashboard`  | Indicadores del panel y órdenes que requieren atención |  Sí  |

</details>

<details open>
<summary><strong>Edificios</strong></summary>

| Método   | Ruta             | Descripción                                 |
| -------- | ---------------- | ------------------------------------------- |
| `GET`    | `/buildings`     | Listado paginado, con búsqueda y ordenación |
| `GET`    | `/buildings/:id` | Detalle del edificio                        |
| `POST`   | `/buildings`     | Crea un edificio                            |
| `PUT`    | `/buildings/:id` | Actualiza un edificio                       |
| `DELETE` | `/buildings/:id` | Elimina un edificio sin ascensores          |

</details>

<details open>
<summary><strong>Ascensores</strong></summary>

| Método   | Ruta                     | Descripción                                                |
| -------- | ------------------------ | ---------------------------------------------------------- |
| `GET`    | `/elevators`             | Listado paginado, con búsqueda, filtros y ordenación       |
| `GET`    | `/elevators/:id`         | Detalle del ascensor                                       |
| `GET`    | `/elevators/:id/history` | Ficha del ascensor y sus órdenes, paginadas y con su parte |
| `POST`   | `/elevators`             | Crea un ascensor dentro de un edificio                     |
| `PUT`    | `/elevators/:id`         | Actualiza un ascensor                                      |
| `DELETE` | `/elevators/:id`         | Elimina un ascensor sin órdenes                            |

</details>

<details open>
<summary><strong>Técnicos</strong></summary>

| Método   | Ruta               | Descripción                                                    |
| -------- | ------------------ | -------------------------------------------------------------- |
| `GET`    | `/technicians`     | Listado paginado, con búsqueda, filtro por estado y ordenación |
| `GET`    | `/technicians/:id` | Detalle del técnico                                            |
| `POST`   | `/technicians`     | Crea un técnico                                                |
| `PUT`    | `/technicians/:id` | Actualiza un técnico, también para activarlo o desactivarlo    |
| `DELETE` | `/technicians/:id` | Elimina un técnico sin órdenes                                 |

</details>

<details open>
<summary><strong>Órdenes de trabajo y partes</strong></summary>

| Método   | Ruta                        | Descripción                                       |
| -------- | --------------------------- | ------------------------------------------------- |
| `GET`    | `/work-orders`              | Listado paginado, con filtros y ordenación        |
| `GET`    | `/work-orders/:id`          | Detalle de la orden                               |
| `POST`   | `/work-orders`              | Crea una orden (estado inicial: pendiente)        |
| `PUT`    | `/work-orders/:id`          | Actualiza una orden que no esté completada        |
| `PATCH`  | `/work-orders/:id/start`    | Pasa una orden de pendiente a en curso            |
| `DELETE` | `/work-orders/:id`          | Elimina una orden pendiente                       |
| `GET`    | `/work-orders/:id/template` | Plantilla de checklist que corresponde a la orden |
| `POST`   | `/work-orders/:id/report`   | Registra el parte y completa la orden             |
| `GET`    | `/work-orders/:id/report`   | Parte de una orden completada                     |

</details>

### Paginación, búsqueda, filtros y ordenación

Los listados aceptan estos parámetros en la _query string_:

| Parámetro                    | Disponible en                   | Valores                                                                                                                                                                           |
| ---------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page`                       | Todos los listados              | Número de página. Por defecto, `1`                                                                                                                                                |
| `limit`                      | Todos los listados              | Resultados por página. Por defecto `10`, máximo `50`                                                                                                                              |
| `search`                     | Edificios, ascensores, técnicos | Edificios: nombre o dirección · Ascensores: código · Técnicos: nombre o email. No distingue mayúsculas                                                                            |
| `type`                       | Ascensores, órdenes             | `electric` / `hydraulic` · `preventive` / `breakdown`                                                                                                                             |
| `buildingId`                 | Ascensores                      | Solo los ascensores de ese edificio                                                                                                                                               |
| `active`                     | Técnicos                        | `true` / `false`                                                                                                                                                                  |
| `status`                     | Órdenes                         | `pending` / `in_progress` / `completed`                                                                                                                                           |
| `technicianId`, `elevatorId` | Órdenes                         | Solo las órdenes de ese técnico o ascensor                                                                                                                                        |
| `overdue`                    | Órdenes                         | `true`: solo las vencidas, es decir, abiertas y con la fecha programada ya pasada                                                                                                 |
| `sort`                       | Todos los listados              | Edificios: `name`, `postalCode`, `createdAt` · Ascensores: `code`, `type`, `createdAt` · Técnicos: `name`, `email`, `createdAt` · Órdenes: `scheduledDate`, `createdAt`, `status` |
| `order`                      | Todos los listados              | `asc` (por defecto) / `desc`                                                                                                                                                      |

Ejemplo: órdenes de avería vencidas, de la más reciente a la más antigua.

```http
GET /api/work-orders?type=breakdown&overdue=true&sort=scheduledDate&order=desc&page=1&limit=10
```

Todos los listados responden con el mismo formato:

```json
{
  "data": ["… resultados de la página …"],
  "pagination": { "page": 1, "limit": 10, "total": 23, "totalPages": 3 }
}
```

### Códigos de estado y errores

| Código                      | Cuándo                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `200 OK` / `201 Created`    | Lectura o actualización correcta / recurso creado                                         |
| `204 No Content`            | Borrado correcto                                                                          |
| `400 Bad Request`           | Datos o parámetros no válidos                                                             |
| `401 Unauthorized`          | Falta el token, no es válido o ha caducado                                                |
| `403 Forbidden`             | El usuario no tiene permiso                                                               |
| `404 Not Found`             | El recurso o la ruta no existen                                                           |
| `409 Conflict`              | La operación incumple una [regla de negocio](#reglas-de-negocio) o duplica un valor único |
| `500 Internal Server Error` | Error inesperado. No se exponen detalles internos                                         |

Todos los errores tienen el mismo formato. Cuando el fallo es de validación, se añade el detalle por campo:

```json
{
  "message": "Datos no válidos",
  "errors": [
    { "field": "postalCode", "message": "Validation is on postalCode failed" }
  ]
}
```

### Probarla desde la terminal

```bash
# 1. Iniciar sesión y copiar el token de la respuesta
curl -X POST https://argos-api-prod.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@argos.com","password":"BORzYjVZ24GuB-Mwexx_N2Ei"}'

# 2. Usar el token en cualquier endpoint protegido
curl https://argos-api-prod.onrender.com/api/buildings?search=mirador \
  -H "Authorization: Bearer <token>"
```

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Autenticación y roles

Argos usa **JSON Web Tokens (JWT)**. La API no guarda sesiones: cada petición lleva su token, y el servidor lo verifica antes de responder.

### Roles

| Rol          | Inicia sesión | Qué puede hacer                                                                      |
| ------------ | :-----------: | ------------------------------------------------------------------------------------ |
| `admin`      |      Sí       | Todo: gestionar edificios, ascensores, técnicos y órdenes, y registrar partes        |
| `technician` |      No       | Nada por ahora: es personal asignable a las órdenes, sin contraseña ni acceso propio |

Los dos roles comparten la tabla `users`. Así, cuando los técnicos tengan acceso desde el móvil (una de las [ampliaciones previstas](#estado-del-proyecto-y-próximos-pasos)), bastará con darles contraseña y abrir los endpoints que les correspondan, sin tocar el modelo de datos.

### Flujo completo

```mermaid
sequenceDiagram
    autonumber
    actor A as Administrador
    participant F as React<br/>AuthProvider · apiFetch
    participant L as localStorage
    participant B as API Express
    participant P as PostgreSQL

    Note over A,P: Inicio de sesión
    A->>F: Email y contraseña
    F->>B: POST /api/auth/login
    B->>P: Busca el usuario por email
    B->>B: Comprueba que está activo, es admin<br/>y la contraseña coincide (bcrypt)
    B-->>F: { token, user }
    F->>L: Guarda el token
    F-->>A: Redirige al panel

    Note over A,P: Cada petición protegida
    F->>L: Lee el token
    F->>B: GET /api/... con Authorization: Bearer token
    B->>B: requireAdmin verifica firma y caducidad
    B->>P: Comprueba que el usuario sigue activo y es admin
    B-->>F: Datos

    Note over A,P: Recargar la página
    F->>B: GET /api/auth/me
    B-->>F: Usuario de la sesión, que se restaura sin volver a hacer login

    Note over A,P: Token caducado o no válido
    B-->>F: 401 Unauthorized
    F->>L: Borra el token
    F-->>A: Vuelve al login automáticamente
```

### En el backend

- **Login** (`auth.controller.js`): valida el formato del email, busca el usuario y compara la contraseña con `bcrypt.compare`. Si todo es correcto, firma un token con el id del usuario (`sub`) y su rol, que caduca según `JWT_EXPIRES_IN` (8 horas por defecto).
- **Protección de rutas** (`auth.middleware.js`): `requireAdmin` se aplica a todas las rutas salvo `login` y `health`. Extrae el token de la cabecera `Authorization`, lo verifica y **vuelve a consultar el usuario en la base de datos**. Si ya no existe o está desactivado responde 401, y si no es administrador, 403. Si todo está bien, deja el usuario en `req.user` para el controlador.

### En el frontend

- **`AuthProvider`** (Context API) guarda el usuario de la sesión y ofrece `login` y `logout` a toda la aplicación mediante el hook `useAuth`.
- **Persistencia:** el token se guarda en `localStorage`. Al recargar, `AuthProvider` llama a `/auth/me` para recuperar el usuario. Mientras tanto, la aplicación muestra "Cargando…" en lugar de redirigir al login antes de tiempo.
- **`ProtectedRoute`** envuelve todas las rutas privadas: si no hay sesión, redirige a `/login`. Y al revés, si ya hay sesión, `/login` redirige al panel.
- **Cierre de sesión automático:** si cualquier petición recibe un 401, `apiFetch` borra el token y avisa a `AuthProvider`, que limpia la sesión. `ProtectedRoute` reacciona y lleva al login, sin que cada pantalla tenga que gestionarlo.

### Medidas de seguridad

| Medida                               | Detalle                                                                                                                                       |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Contraseñas con hash                 | bcrypt con 10 rondas de _salt_. Nunca se guarda la contraseña en claro                                                                        |
| El hash nunca sale de la API         | El modelo `User` lo excluye por defecto de todas las consultas, y solo el login lo pide de forma explícita                                    |
| Mensaje de error genérico            | El login responde siempre "Credenciales incorrectas", sin revelar si el email existe, si el usuario está desactivado o si no es administrador |
| Algoritmo fijado                     | El token se verifica solo con `HS256`, y se rechaza cualquier otro algoritmo                                                                  |
| Revocación inmediata                 | Como cada petición vuelve a consultar el usuario, desactivarlo le corta el acceso al instante, aunque su token no haya caducado               |
| Secreto obligatorio                  | La API no firma ni verifica tokens si falta `JWT_SECRET`                                                                                      |
| CORS restringido                     | Solo se aceptan peticiones desde el origen del cliente (`CLIENT_URL`)                                                                         |
| Contraseña del administrador inicial | El seed exige al menos 12 caracteres                                                                                                          |

> [!NOTE]
> **Limitación conocida:** guardar el token en `localStorage` es sencillo y funciona bien con una API en otro dominio, pero lo deja accesible a JavaScript si la página sufriera un ataque XSS. La alternativa más robusta sería una cookie `httpOnly`, que está en las [mejoras pendientes](#estado-del-proyecto-y-próximos-pasos).

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Validaciones

Los datos se validan en **tres capas**. Cada una tiene su función, y ninguna confía en que la anterior haya hecho su trabajo:

```mermaid
flowchart LR
    U(["Usuario"]) --> F["1 · Formulario React<br/>respuesta inmediata"]
    F --> C["2 · Controlador<br/>limpia y comprueba la petición"]
    C --> M["3 · Modelo<br/>Sequelize / Mongoose"]
    M --> DB[("Base de datos")]
    F -.->|"error en el campo"| U
    C -.->|"400 / 409"| U
    M -.->|"400 con detalle por campo"| U
```

| Capa               | Qué hace                                                                                                       | Por qué                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **1. Formulario**  | Comprueba los campos antes de enviar y muestra el error junto a cada uno                                       | Respuesta inmediata, sin esperar a la red                                                          |
| **2. Controlador** | Se queda solo con los campos permitidos, quita espacios, valida identificadores y aplica las reglas de negocio | La API no puede fiarse del cliente: cualquiera puede llamarla directamente, por ejemplo con `curl` |
| **3. Modelo**      | Valida formatos, tipos, valores permitidos y coherencia antes de escribir                                      | Es la última barrera, y protege los datos venga la petición de donde venga, incluido el seed       |

### Expresiones regulares

Las mismas regex están en el frontend (`client/src/utils/validators.js`) y en el backend (modelos y controladores), así que el usuario ve en el formulario el mismo criterio que luego aplica la API.

| Dato                        | Regex                              | Qué acepta                                                                                                     | Dónde se aplica                                                                                             |
| --------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Email                       | `^[^\s@]+@[^\s@]+\.[^\s@]+$`       | Texto sin espacios con una `@` y un dominio con punto                                                          | Login y formulario de técnico. El controlador de login la repite, y el modelo `User` añade además `isEmail` |
| Código postal               | `^(0[1-9]\|[1-4]\d\|5[0-2])\d{3}$` | 5 dígitos con un prefijo de provincia española real, del `01` al `52`. Rechaza, por ejemplo, `00000` o `53000` | Formulario y modelo de edificio                                                                             |
| Teléfono                    | `^[6-9]\d{8}$`                     | 9 dígitos que empiezan por 6 o 7 (móvil) o por 8 o 9 (fijo)                                                    | Formulario y modelo de edificio                                                                             |
| Código de ascensor          | `^ASC-\d{4}$`                      | `ASC-` seguido de 4 dígitos, por ejemplo `ASC-0042`. Se guarda siempre en mayúsculas                           | Formulario y modelo de ascensor                                                                             |
| Clave de campo de plantilla | `^[a-z][a-zA-Z0-9]*$`              | Identificador en _camelCase_ que empieza por minúscula, por ejemplo `motorTemperature`                         | Esquema `ChecklistTemplate` de Mongoose                                                                     |

### Otras validaciones

<details>
<summary><strong>Frontend</strong></summary>

<br />

- Campos obligatorios en todos los formularios, con el mensaje de error asociado al campo (`aria-invalid` y `aria-describedby`) para los lectores de pantalla.
- Se quitan los espacios de los extremos de los textos antes de enviarlos (`trimValues`).
- El formulario del parte se genera a partir de la plantilla y comprueba que los campos obligatorios estén respondidos. Las preguntas de sí/no son botones de opción, así que "sin responder" nunca se confunde con "no".
- El botón de envío se desactiva mientras la petición está en curso, para evitar envíos dobles.
- Los errores de la API (por ejemplo, un 409) se muestran en el propio formulario o diálogo.

</details>

<details>
<summary><strong>Backend: controladores</strong></summary>

<br />

- **Lista blanca de campos** (`pickFields`): de cada petición solo se toman los campos previstos, así que no se puede, por ejemplo, cambiar el `role` de un técnico o el `status` de una orden mandándolo en el cuerpo.
- **Identificadores** (`parseId`): cualquier id de la URL, del cuerpo o de la _query string_ tiene que ser un entero positivo. Si no lo es, se responde 400 antes de llegar a la base de datos.
- **Referencias existentes:** al crear un ascensor se comprueba que el edificio existe, y al crear una orden, que existen el ascensor y el técnico, y que el técnico está activo.
- **Respuestas del parte** (`validateAnswers`): cada respuesta se valida contra su campo de la plantilla. Se comprueba el tipo (booleano, número finito, texto de hasta 1000 caracteres u opción de la lista), que estén todos los obligatorios y que no se responda a campos que la plantilla no tiene.
- **Parámetros de los listados:** la paginación se limita a un máximo de 50, y la ordenación solo acepta los campos previstos. Un valor desconocido no da error: se usa el valor por defecto.

</details>

<details>
<summary><strong>Backend: modelos</strong></summary>

<br />

- **Sequelize:** campos obligatorios y no vacíos, `ENUM` para los tipos y los estados, email único y normalizado, código de ascensor único, y validaciones de modelo que cruzan campos. Por ejemplo, que una orden iniciada tenga técnico, que `completed_at` solo exista en las órdenes completadas o que un administrador tenga contraseña.
- **Mongoose:** tipos de campo permitidos en las plantillas, opciones obligatorias (al menos dos) solo en los campos de selección, claves de campo sin repetir, `elevatorType` obligatorio solo en las plantillas preventivas, versión entera y positiva, y observaciones del parte de hasta 1000 caracteres.

</details>

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Testing

| Proyecto | Herramientas                     | Archivos | Tests |   Resultado    |
| -------- | -------------------------------- | :------: | :---: | :------------: |
| Backend  | Jest                             |    5     |  27   | ✅ Todos pasan |
| Frontend | Vitest + Testing Library + jsdom |    1     |   4   | ✅ Todos pasan |

```bash
cd server && npm test   # Jest
cd client && npm test   # Vitest
```

Los nombres de los tests están en español y describen el comportamiento esperado, así que la salida de la ejecución se lee como una especificación.

### Backend: tests unitarios con Jest

Se prueban las **funciones puras de `utils/`**. Son las piezas en las que se apoyan todos los controladores: si fallan, falla toda la API.

| Archivo                   | Qué comprueba                                                                                                                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validateAnswers.test.js` | Las respuestas del parte se validan contra la plantilla: acepta las válidas y quita espacios, exige las obligatorias, permite omitir las opcionales, y rechaza campos que no existen y tipos incorrectos   |
| `pagination.test.js`      | Valores por defecto (página 1, 10 resultados), cálculo del _offset_, límite máximo de 50, valores no válidos y cálculo del total de páginas, incluido el caso sin resultados                               |
| `parseId.test.js`         | Convierte un id válido en número, y rechaza con un error 400 y un mensaje claro los valores que no son enteros positivos                                                                                   |
| `pickFields.test.js`      | Copia solo los campos permitidos (por ejemplo, ignora un `role: "admin"` colado en la petición), quita espacios de los textos y conserva los valores que no son texto, incluido `null`                     |
| `dates.test.js`           | La fecha de "hoy" usa la **hora de España** y no la UTC, y una orden solo está vencida si su fecha ya pasó y no está completada. Usa relojes simulados (`jest.useFakeTimers`) para fijar el momento exacto |

### Frontend: test de componente con Vitest y Testing Library

`LoginForm.test.jsx` prueba el formulario de login **como lo usaría una persona**: busca los campos por su etiqueta, escribe con `user-event` y comprueba lo que aparece en pantalla, sin depender de cómo está implementado por dentro.

| Test                | Qué comprueba                                                      |
| ------------------- | ------------------------------------------------------------------ |
| Email no válido     | Muestra el error y **no** envía el formulario                      |
| Falta la contraseña | Muestra el error y **no** envía el formulario                      |
| Envío correcto      | Envía el email sin espacios en los extremos y la contraseña        |
| Error de la API     | Muestra el mensaje que devuelve la API y vuelve a activar el botón |

### Qué no está cubierto, y por qué

El tiempo de testing se ha dedicado a la lógica que más se reutiliza y al punto de entrada de la aplicación. Quedan fuera, como siguiente paso:

- **Controladores y middleware de autenticación:** necesitan simular las bases de datos o levantar una de pruebas, por ejemplo con Supertest y una base de datos efímera.
- **Resto de componentes y páginas** del frontend.
- **Tests de extremo a extremo (E2E)**, por ejemplo con Playwright, que recorran el flujo completo de una orden en el navegador.

Mientras tanto, cada funcionalidad se ha **probado a mano en producción**, también desde el móvil, al terminarla, con un repaso completo al final del proyecto. Además, los endpoints de consulta (`GET`) de la API se han probado desde [Swagger](#documentación-interactiva-con-swagger), en local y en producción. Las operaciones de escritura se han probado desde la propia aplicación, para no alterar los datos de la demo fuera del flujo normal.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Accesibilidad y responsive

| Comprobación                                                | Resultado                                                |
| ----------------------------------------------------------- | -------------------------------------------------------- |
| Lighthouse, categoría _Accessibility_                       | **100 en todas las páginas**                             |
| Uso completo solo con teclado                               | ✅ Superado                                              |
| Pantalla de 360 px de ancho, el móvil más estrecho habitual | ✅ Sin desbordamientos ni scroll horizontal de la página |
| Prueba en un móvil real, en producción                      | ✅ Superada                                              |

### Mobile-first

Los estilos se escriben primero para el móvil, y con los _breakpoints_ de Tailwind (`sm:`, `md:`, `lg:`) se amplían para pantallas mayores. Es el mismo principio que las _media queries_ `min-width`.

- **Menú:** en el móvil se recoge en un botón de hamburguesa. A partir de `md` se muestra en línea en la cabecera.
- **Panel de control:** los indicadores se muestran en 2 columnas en el móvil y en 4 en pantallas grandes, siempre con la misma altura.
- **Tablas:** dentro de un contenedor con scroll horizontal propio, así que se pueden recorrer en el móvil sin que se desborde la página.
- **Fichas de datos** (edificio, ascensor, orden y parte): a una columna en el móvil y a dos a partir de `sm`.
- **Formularios:** a una sola columna y con un ancho máximo, para que se lean igual de bien en cualquier pantalla.

Puedes ver el resultado en las [capturas de móvil](#en-el-móvil) de la guía de uso.

### HTML semántico

- Estructura de página con `<header>`, `<nav aria-label="Principal">`, un único `<main>` y una `<section>` por bloque de contenido.
- Títulos jerárquicos: un `<h1>` por página y `<h2>` para cada bloque.
- Las tablas usan `<th scope="col">`, las fichas de datos usan listas de definición (`<dl>`, `<dt>`, `<dd>`) y cada parte de revisión es un `<article>`.
- Las preguntas de sí/no del parte se agrupan en un `<fieldset>` con su `<legend>`.
- **Navegación con `<a>` y acciones con `<button>`**: los enlaces llevan a otra página y los botones hacen algo en la página actual.

### Accesibilidad

| Técnica                              | Dónde                                                                                                                                                    |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enlace **"Saltar al contenido"**     | Primer elemento de la página. Es invisible hasta que recibe el foco con el tabulador, y lleva directamente al `<main>`                                   |
| Foco siempre visible                 | Contorno común con `:focus-visible`, solo cuando se navega con teclado                                                                                   |
| Título de pestaña por página         | Cada pantalla tiene su `<title>` ("Edificios · Argos", "Orden #17 · Argos"…), con la etiqueta nativa de React 19                                         |
| Etiquetas en todos los campos        | `<label>` asociado a cada campo, y el error enlazado con `aria-describedby` y marcado con `aria-invalid`                                                 |
| Mensajes anunciados                  | Los errores usan `role="alert"` y los estados de carga `role="status"`, así que los lectores de pantalla los leen sin que el usuario tenga que buscarlos |
| Menú móvil accesible                 | El botón indica si el menú está abierto (`aria-expanded`) y qué controla (`aria-controls`). Los iconos son decorativos (`aria-hidden`)                   |
| Diálogo de confirmación nativo       | `<dialog>` con `showModal()`: atrapa el foco, se cierra con `Esc` y devuelve el foco al cerrarse, sin librerías                                          |
| Texto solo para lectores de pantalla | Clase `sr-only` donde un enlace necesita contexto, por ejemplo "ASC-0003 _(ver historial)_"                                                              |
| Contraste                            | La paleta de grises oscuros de Tailwind (`slate`) cumple el contraste mínimo de WCAG AA, como confirma Lighthouse                                        |
| Idioma                               | `<html lang="es">`, para que los lectores de pantalla usen la pronunciación correcta                                                                     |

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Entornos y despliegue

### Entornos

|                    | Local                                                                         | Pre-producción                           | Producción                                       |
| ------------------ | ----------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------ |
| **Dónde**          | El ordenador de quien desarrolla                                              | Render                                   | Render                                           |
| **Rama**           | Ramas `feature/*`                                                             | `develop`                                | `main`                                           |
| **Cliente**        | Servidor de Vite (`npm run dev`) en `localhost:5173`, con recarga en caliente | _Static Site_ `argos-app-dev`            | _Static Site_ `argos-app-prod`                   |
| **API**            | `nodemon` en `localhost:3000`, que se reinicia al guardar                     | _Web Service_ `argos-api-dev`            | _Web Service_ `argos-api-prod`                   |
| **Variables**      | Archivos `.env` locales, que no se suben al repositorio                       | Panel de cada servicio en Render         | Panel de cada servicio en Render                 |
| **Bases de datos** | Proyecto de Supabase y clúster de Atlas                                       | Las mismas que producción                | Proyecto de Supabase y clúster de Atlas          |
| **Para qué**       | Desarrollar y probar cada funcionalidad                                       | Comprobar los cambios en un entorno real | La versión entregada, la que usa la demo pública |

El código es el mismo en los tres entornos. Lo que cambia es la **configuración**, que se lee siempre de variables de entorno: URLs, cadenas de conexión y secretos. Nada de eso está escrito en el código.

Pre-producción y producción **comparten las bases de datos**. Es una decisión consciente: los datos son de prueba y así no hay que mantener dos copias sincronizadas. La contrapartida es que lo que se cree o se borre en pre-producción también se ve en la demo; separarlas está entre los [próximos pasos](#próximos-pasos).

### Flujo de despliegue

```mermaid
flowchart LR
    F["feature/*<br/>local"] -->|"merge --no-ff"| D["develop"]
    D -->|"git push"| PRE["Render: pre-producción<br/>argos-app-dev · argos-api-dev"]
    D -->|"merge"| M["main"]
    M -->|"git push"| PRO["Render: producción<br/>argos-app-prod · argos-api-prod"]
```

1. Cada funcionalidad se desarrolla en su rama `feature/*` y se prueba en local.
2. Al terminarla, se fusiona en `develop` con `--no-ff` y se sube a GitHub.
3. Render detecta el push en `develop` y despliega automáticamente el cliente y la API de **pre-producción**.
4. Se comprueba la funcionalidad en pre-producción, también desde el móvil.
5. Cuando está comprobada, `develop` se fusiona en `main` y Render despliega **producción** de la misma forma.

Los cambios siempre entran por `develop` y pasan a `main` con un merge, nunca directamente, para que las dos ramas no se separen.

### Configuración en Render

Cada entorno tiene su propio cliente y su propia API, con la misma configuración. Solo cambian la rama de la que se despliegan y los valores de `VITE_API_URL` y `CLIENT_URL`.

|                          | Cliente                                   | API                                                                       |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------- |
| **Tipo de servicio**     | Static Site                               | Web Service (Node)                                                        |
| **Directorio raíz**      | `client`                                  | `server`                                                                  |
| **Build Command**        | `npm install && npm run build`            | `npm ci`                                                                  |
| **Publish / Start**      | Publica `dist/`                           | `npm start`                                                               |
| **Variables de entorno** | `VITE_API_URL`                            | `CLIENT_URL`, `DATABASE_URL`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` |
| **Extra**                | Regla de reescritura `/*` → `/index.html` | —                                                                         |

La API se instala con `npm ci` en lugar de `npm install`: instala exactamente las versiones de `package-lock.json`, sin actualizar ninguna, así que en producción corre lo mismo que se probó en local.

> [!IMPORTANT]
> **Dos detalles que hacen que funcione:**
>
> - **La regla de reescritura del cliente.** React Router gestiona las rutas en el navegador, pero si alguien recarga `/orders/17`, el servidor estático busca un archivo que no existe. La regla le sirve siempre `index.html` y React Router hace el resto.
> - **Cada servicio apunta al otro de su mismo entorno.** `VITE_API_URL` del cliente lleva la URL de la API terminada en `/api`, y `CLIENT_URL` de la API lleva la del cliente, sin barra final, que es el único origen que CORS acepta. Así el cliente de pre-producción no puede llamar a la API de producción, ni al revés. Además, `VITE_API_URL` se incrusta en el código al compilar, así que si cambia hay que volver a desplegar el cliente.

### Bases de datos en la nube

| Servicio                                       | Base de datos | Notas                                                                                                                                                                                                                                                                                |
| ---------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Supabase](https://supabase.com)               | PostgreSQL    | Conexión por SSL mediante `DATABASE_URL`                                                                                                                                                                                                                                             |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | MongoDB       | Conexión mediante `MONGO_URI`. El acceso por red está **restringido por IP**: solo se admiten los rangos de IPs de salida de Render (que aparecen en el panel del servicio, en _Connect → Outbound_) y los equipos de desarrollo, en lugar de abrirlo a cualquier IP con `0.0.0.0/0` |

El esquema y los datos de ejemplo se cargan con el [seed](#4-crear-las-tablas-y-cargar-los-datos-de-ejemplo), ejecutado con las variables de producción.

> [!NOTE]
> **Plan gratuito.** Cada _Web Service_ de Render se suspende tras unos 15 minutos sin peticiones, y la primera petición después tarda unos segundos en despertarlo. Se valoró un "ping" periódico para mantenerlo despierto, pero se descartó para no agotar las horas gratuitas mensuales de Render. En las pruebas, el arranque en frío es corto.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Metodología de trabajo

El proyecto se ha desarrollado en **dos sprints** entre el 30 de noviembre y el 8 de diciembre de 2026, con Scrum en Trello y Git con ramas por funcionalidad.

| Dato                                      |   Valor    |
| ----------------------------------------- | :--------: |
| Commits                                   | Más de 150 |
| Ramas de trabajo, fusionadas en `develop` | Más de 20  |
| Sprints                                   |     2      |

### Git: modelo de ramas

```mermaid
gitGraph
    commit id: "first commit"
    branch develop
    checkout develop
    commit id: "setup"
    branch feature/auth
    checkout feature/auth
    commit id: "JWT login"
    commit id: "requireAdmin"
    checkout develop
    merge feature/auth
    branch feature/buildings
    checkout feature/buildings
    commit id: "CRUD edificios"
    checkout develop
    merge feature/buildings
    commit id: "…"
    checkout main
    merge develop id: "entrega"
```

| Rama                | Uso                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `main`              | Versión entregada, desplegada en producción. Solo recibe merges de `develop`                                |
| `develop`           | Rama de integración, desplegada en pre-producción                                                           |
| `feature/*`         | Una por funcionalidad: `feature/auth`, `feature/work-orders`, `feature/orders-frontend`, `feature/swagger`… |
| `chore/*`, `docs/*` | Tareas de mantenimiento y documentación: `chore/favicon`, `docs/readme`                                     |

- Cada rama sale de `develop` y vuelve a ella con **`merge --no-ff`**, así que en el historial queda un commit de merge por funcionalidad y se ve qué commits forman parte de cada una.
- Commits pequeños y con un solo propósito, siguiendo **[Conventional Commits](https://www.conventionalcommits.org/es/)**:

| Prefijo     | Uso                                            | Commits (aprox.) |
| ----------- | ---------------------------------------------- | :--------------: |
| `feat:`     | Nueva funcionalidad                            |        87        |
| `docs:`     | Documentación: README, Swagger                 |    Más de 20     |
| `test:`     | Tests                                          |        6         |
| `chore:`    | Configuración, dependencias, mantenimiento     |        6         |
| `refactor:` | Mejoras internas sin cambiar el comportamiento |        5         |
| `fix:`      | Corrección de errores                          |        2         |
| `style:`    | Formato de código                              |        1         |

### Trello: Scrum

Tablero público: **[Argos - TF](https://trello.com/b/7vaTnlhT/argos-tf)**

![Tablero de Trello del proyecto](docs/screenshots/trello.png)

| Columna         | Significado                                                         |
| --------------- | ------------------------------------------------------------------- |
| Product Backlog | Todas las tareas pendientes de planificar, incluidas las opcionales |
| Sprint actual   | Lo comprometido para el sprint en curso                             |
| En proceso      | Lo que se está desarrollando                                        |
| En revisión     | Terminado y en revisión o pruebas                                   |
| Hecho           | Probado, fusionado en `develop` y comprobado en producción          |

**Sprints:**

| Sprint       | Objetivo                                                                                                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sprint 1** | Fase 1 (idea, MVP y feedback), configuración del proyecto, conexión de las dos bases de datos, modelos, seed, API REST completa, primer despliegue y arranque del frontend con el login |
| **Sprint 2** | Pantallas del frontend (órdenes, partes, historial, panel), accesibilidad, tests, Swagger, prueba completa en producción y documentación                                                |

**Historias de usuario:** las funcionalidades se escriben desde el punto de vista de quien las usa, por ejemplo _"Como administrador, quiero crear, asignar y filtrar órdenes"_ o _"Como administrador, quiero registrar el parte de una orden"_.

**Etiquetas:** cada tarjeta lleva la etiqueta de su sprint y la de su área (`Backend`, `Frontend`, `Base de datos`, `Testing`, `Despliegue`, `Documentación`). Las mejoras que no entran en el alcance llevan la etiqueta `Opcional` y se quedan en el backlog como [próximos pasos](#estado-del-proyecto-y-próximos-pasos).

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Requisitos del proyecto

Correspondencia entre los requisitos del [enunciado](REQUISITOS.md) y lo que se ha hecho en Argos. Las ideas del enunciado que no encajaban en el proyecto aparecen marcadas, con el motivo.

**Leyenda:** ✅ hecho · ❌ no hecho

### Requisitos generales

| Requisito                                 |     | Dónde                                                                                                                         |
| ----------------------------------------- | :-: | ----------------------------------------------------------------------------------------------------------------------------- |
| Git con ramas y commits                   | ✅  | Más de 20 ramas de trabajo, merges `--no-ff` y Conventional Commits. Ver [Metodología](#git-modelo-de-ramas)                  |
| README bien documentado                   | ✅  | Este documento                                                                                                                |
| Trello con Scrum                          | ✅  | [Tablero público](https://trello.com/b/7vaTnlhT/argos-tf), 2 sprints e historias de usuario. Ver [Metodología](#trello-scrum) |
| Código limpio                             | ✅  | Capas separadas, nombres consistentes, Prettier y ESLint. Ver [Estructura](#estructura-del-proyecto)                          |
| Validaciones con regex                    | ✅  | Las mismas regex en el front y en el back. Ver [Validaciones](#expresiones-regulares)                                         |
| Despliegue                                | ✅  | Render, Supabase y MongoDB Atlas. Ver [Despliegue](#entornos-y-despliegue)                                                    |
| Aplicación full stack: React + Express    | ✅  | `client/` y `server/`                                                                                                         |
| Bases de datos SQL y NoSQL con relaciones | ✅  | PostgreSQL y MongoDB. Ver [Modelo de datos](#modelo-de-datos)                                                                 |
| Mobile-first y semántica HTML5            | ✅  | Ver [Accesibilidad y responsive](#accesibilidad-y-responsive)                                                                 |
| Asincronía con HTTP                       | ✅  | `async/await` y `fetch` en el cliente, y controladores `async` en Express                                                     |

### Requisitos del backend

| Requisito                             |     | Dónde                                                                                                |
| ------------------------------------- | :-: | ---------------------------------------------------------------------------------------------------- |
| API REST con Express                  | ✅  | 29 endpoints. Ver [API REST](#api-rest)                                                              |
| CRUD completo: GET, POST, PUT, DELETE | ✅  | Edificios, ascensores, técnicos y órdenes, además de `PATCH` para iniciar una orden                  |
| Sin plantillas (Pug…)                 | ✅  | La API solo devuelve JSON, y la interfaz es React                                                    |
| Al menos 2 o 3 relaciones             | ✅  | 3 relaciones 1:N en PostgreSQL, 1 referencia en MongoDB y 2 enlaces entre las dos bases              |
| PostgreSQL + ORM Sequelize            | ✅  | `server/models/sql/`                                                                                 |
| MongoDB + ODM Mongoose                | ✅  | `server/models/mongo/`                                                                               |
| Paginación                            | ✅  | Todos los listados, con `page` y `limit` (máximo 50)                                                 |
| Autenticación con JWT                 | ✅  | Ver [Autenticación y roles](#autenticación-y-roles)                                                  |
| Autenticación con Google              | ❌  | Fuera del alcance: el acceso es solo para el personal de oficina, con cuentas creadas por la empresa |
| Documentación con Swagger             | ✅  | OpenAPI 3 en [`/api/docs`](https://argos-api-prod.onrender.com/api/docs)                             |
| Testing unitario                      | ✅  | 27 tests con Jest. Ver [Testing](#testing)                                                           |
| Testing E2E                           | ❌  | Sustituido por pruebas manuales en producción. Previsto con Playwright                               |
| Librerías                             | ✅  | bcryptjs, jsonwebtoken, cors, dotenv, swagger-ui-express… Ver [Stack](#backend)                      |

### Requisitos del frontend

| Requisito                           |     | Dónde                                                                                          |
| ----------------------------------- | :-: | ---------------------------------------------------------------------------------------------- |
| Comunicación entre componentes      | ✅  | Datos por props y avisos por callbacks: los formularios reciben `onSubmit` e `initialValues`   |
| `useState`                          | ✅  | Formularios, menú móvil y estados de carga                                                     |
| `useEffect` con peticiones HTTP     | ✅  | `useFetch`, `useList` y `AuthProvider` (restaurar la sesión)                                   |
| `useContext`                        | ✅  | `AuthContext`, consumido con el hook `useAuth`                                                 |
| `useParams`                         | ✅  | Páginas de detalle, edición e historial (`/orders/:id`, `/elevators/:id/history`…)             |
| `useRef`                            | ✅  | `ConfirmDialog`, para abrir y cerrar el `<dialog>` nativo con `showModal()`                    |
| Custom hooks                        | ✅  | `useList`, `useFetch` y `useAuth` en `client/src/hooks/`                                       |
| Testing unitario                    | ✅  | Vitest y Testing Library sobre `LoginForm`                                                     |
| Testing E2E                         | ❌  | Ver el requisito equivalente del backend                                                       |
| Enrutamiento                        | ✅  | React Router 8 con rutas anidadas, `Layout` común y rutas con parámetros                       |
| Librería de estilos                 | ✅  | Tailwind CSS 4                                                                                 |
| `reset.css`                         | ✅  | Preflight, la capa base de Tailwind, que normaliza los estilos del navegador                   |
| Mobile-first y media queries        | ✅  | _Breakpoints_ `sm`, `md` y `lg` de Tailwind, que son media queries `min-width`                 |
| Semántica HTML5                     | ✅  | `header`, `nav`, `main`, `section`, `article`, `dl`, `fieldset`, `dialog`                      |
| Filtros de búsqueda y ordenación    | ✅  | Búsqueda, filtros y orden en todos los listados, guardados en la URL con `useSearchParams`     |
| Manejo de formularios               | ✅  | Formularios controlados, validación por campo, errores de la API y botón desactivado al enviar |
| Autenticación y protección de rutas | ✅  | `ProtectedRoute` y cierre de sesión automático ante un 401                                     |

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Estado del proyecto y próximos pasos

### Estado actual

**El MVP está completo, desplegado y probado en producción.** Todo el alcance funcional previsto está terminado:

| Área                                       | Estado |
| ------------------------------------------ | :----: |
| Autenticación y rutas protegidas           |   ✅   |
| Edificios y ascensores                     |   ✅   |
| Técnicos                                   |   ✅   |
| Órdenes de trabajo y su ciclo de vida      |   ✅   |
| Partes de revisión con checklists por tipo |   ✅   |
| Historial del ascensor                     |   ✅   |
| Panel de control                           |   ✅   |
| Accesibilidad y responsive                 |   ✅   |
| Tests, Swagger y documentación             |   ✅   |
| Despliegue                                 |   ✅   |

**Avance del tablero:** las 37 tareas del alcance están completadas (**100 %**), incluidas las de la propia entrega:

- [x] Terminar este README
- [x] Preparar la presentación y ensayar la demo
- [x] Fusionar `develop` en `main` y entregar

### Próximos pasos

Las mejoras que no entraron en el alcance están en el backlog de Trello con la etiqueta `Opcional`. Junto con las que han ido apareciendo durante el desarrollo, se agrupan así:

**Funcionalidades**

| Mejora                                     | Detalle                                                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Filtrar las órdenes por técnico            | El backend ya acepta `?technicianId=`. Solo falta el selector en el listado. Ayuda a reasignar órdenes antes de desactivar a un técnico |
| Órdenes de los próximos 7 días en el panel | Para planificar la semana                                                                                                               |
| Ascensores con más averías                 | Para detectar los equipos problemáticos                                                                                                 |
| Trabajo por técnico                        | Para repartir la carga entre el equipo                                                                                                  |

**Calidad y arquitectura**

| Mejora                              | Detalle                                                                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Capa de servicios en el backend     | Sacar las consultas y las reglas de negocio de los controladores a `server/services/`, para reutilizarlas y probarlas sin `req` ni `res` |
| Más tests                           | Controladores y middleware con Supertest y una base de datos de pruebas, más componentes del frontend y E2E con Playwright               |
| Integración continua                | GitHub Actions que ejecute los tests, el lint y la build en cada push a `develop` y `main`                                               |
| Token en cookie `httpOnly`          | Para que el token no sea accesible desde JavaScript ante un posible XSS                                                                  |
| Timeout y cancelación en `apiFetch` | Con `AbortController`, para no dejar peticiones colgadas                                                                                 |

**Infraestructura**

| Mejora                     | Detalle                                                                           |
| -------------------------- | --------------------------------------------------------------------------------- |
| Bases de datos por entorno | Pre-producción y producción ya están separados, pero comparten las bases de datos |
| Evitar el arranque en frío | Un _ping_ periódico a `/api/health`, o un plan de pago de Render                  |

### Visión de producto

Hacia dónde podría crecer Argos como producto real para empresas mantenedoras:

- **App para técnicos:** que cada técnico vea sus órdenes y rellene el parte desde el móvil, en el propio ascensor. El modelo de datos ya está preparado, porque los técnicos son usuarios con su propio rol.
- **Firma del cliente** y **fotos** adjuntas al parte.
- **Parte en PDF**, para enviarlo a la comunidad de vecinos o a la administración.
- **Modo sin conexión**, para salas de máquinas o sótanos sin cobertura.
- **Avisos automáticos** de revisiones próximas y vencidas.
- **Otros sectores:** el sistema de plantillas de checklist ya es genérico, porque los campos se definen como datos y no en el código. Para dar servicio a climatización, calderas o electricidad bastaría con generalizar el "ascensor" a "equipo", con sus propios tipos, y crear las plantillas de cada sector.

<p align="right"><a href="#índice">Volver al índice ↑</a></p>

## Autor

<div align="center">

**Borja Jiménez**

[![GitHub](https://img.shields.io/badge/GitHub-Ghyn--GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Ghyn-GitHub)

Proyecto final individual del bootcamp **FullStack 2026 - The Bridge**

</div>

<p align="right"><a href="#índice">Volver al índice ↑</a></p>
