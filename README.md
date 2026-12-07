<div align="center">

<img src="client/public/favicon.svg" alt="Logo de Argos" width="96" />

# Argos

**Gestión del mantenimiento de ascensores: edificios, equipos, técnicos, órdenes de trabajo y partes de revisión en una sola aplicación.**

<!-- TODO: badges -->

[**Ver demo**](https://argos-app-4lg8.onrender.com) · [**API**](https://argos-api-izpa.onrender.com/api/health) · [**Documentación Swagger**](https://argos-api-izpa.onrender.com/api/docs)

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
18. [Requisitos del curso](#requisitos-del-curso)
19. [Estado del proyecto y próximos pasos](#estado-del-proyecto-y-próximos-pasos)
20. [Autor](#autor)

---

## Sobre el proyecto

### El problema

Muchas empresas de mantenimiento de ascensores siguen organizando sus revisiones con papel, WhatsApp y hojas de Excel. La oficina no sabe a simple vista qué revisiones están pendientes o atrasadas, los partes se pierden o llegan incompletos, y consultar el historial de un ascensor concreto supone buscar entre carpetas y mensajes.

### La solución

**Argos** centraliza todo el ciclo de trabajo en una sola aplicación web:

1. La oficina da de alta los **edificios** y sus **ascensores**, y gestiona la plantilla de **técnicos**.
2. Para cada ascensor crea una **orden de trabajo**, que puede ser preventiva o por avería, con su fecha prevista, y se la asigna a un técnico.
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

## Demo en vivo

La aplicación está desplegada en Render y se puede probar sin instalar nada:

| Servicio | URL |
| --- | --- |
| Aplicación web (React) | https://argos-app-4lg8.onrender.com |
| API REST (Express) | https://argos-api-izpa.onrender.com/api |
| Documentación de la API (Swagger) | https://argos-api-izpa.onrender.com/api/docs |
| Estado de la API | https://argos-api-izpa.onrender.com/api/health |

### Credenciales de prueba

| Rol | Email | Contraseña |
| --- | --- | --- |
| Administrador | `admin@argos.com` | `BORzYjVZ24GuB-Mwexx_N2Ei` |

La base de datos de la demo es de pruebas y se rellena con datos de ejemplo mediante el [seed](#puesta-en-marcha-en-local): edificios, ascensores, técnicos, órdenes en distintos estados y partes ya registrados. Puedes crear, editar y borrar con libertad.

> [!NOTE]
> El backend está en el plan gratuito de Render, que **suspende el servicio tras un rato sin uso**. La primera petición puede tardar unos segundos mientras arranca. Si el login tarda la primera vez, espera un momento y vuelve a intentarlo.

> [!TIP]
> Para probar en Swagger los endpoints protegidos, haz primero `POST /api/auth/login` con las credenciales de arriba, copia el `token` de la respuesta y pégalo en el botón **Authorize**.

## Funcionalidades

<!-- TODO -->

## Guía de uso

<!-- TODO -->

## Stack tecnológico

<!-- TODO -->

## Arquitectura

<!-- TODO -->

## Modelo de datos

<!-- TODO -->

## Estructura del proyecto

<!-- TODO -->

## Puesta en marcha en local

<!-- TODO -->

## Scripts disponibles

<!-- TODO -->

## API REST

<!-- TODO -->

## Autenticación y roles

<!-- TODO -->

## Validaciones

<!-- TODO -->

## Testing

<!-- TODO -->

## Accesibilidad y responsive

<!-- TODO -->

## Entornos y despliegue

<!-- TODO -->

## Metodología de trabajo

<!-- TODO -->

## Requisitos del curso

<!-- TODO -->

## Estado del proyecto y próximos pasos

<!-- TODO -->

## Autor

<!-- TODO -->
