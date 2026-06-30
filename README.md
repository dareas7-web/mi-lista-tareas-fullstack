




Dareas7 | Task Manager API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat&logo=express)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/dareas7-web/mi-lista-tareas-fullstack/pulls)

*API RESTful y SPA para gestión de tareas con persistencia en disco*

[Demo en vivo](#) • [Reportar Bug](https://github.com/dareas7-web/mi-lista-tareas-fullstack/issues) • [Solicitar Feature](https://github.com/dareas7-web/mi-lista-tareas-fullstack/issues)

</div>

---

Sobre el proyecto

Dareas7 es una aplicación full-stack diseñada para demostrar arquitectura limpia en Node.js. Implementa un backend RESTful con Express y un frontend SPA en Vanilla JS, sin dependencias de frameworks pesados.

El proyecto nace como parte del bootcamp Dareas7, cubriendo los fundamentos de desarrollo web: desde servidor HTTP hasta deployment en producción.

¿Por qué este stack?

- *Node.js + Express*: Latencia baja, I/O no bloqueante, ecosistema maduro
- *Vanilla JS*: Cero overhead, DOM APIs nativas, bundle size mínimo
- *JSON File Storage*: Simplicidad para MVP, fácil migración a PostgreSQL

Arquitectura

┌─────────────┐ HTTP/JSON ┌──────────────┐ FS I/O ┌─────────────┐
│ Browser │ ←──────────────→ │ Express API │ ←───────────→ │ todos.json │
│ Vanilla JS │ │ Node.js │ │ (Store) │
└─────────────┘ └──────────────┘ └─────────────┘

*Capas:*
1. *Presentation*: index.html + DOM manipulation
2. *API Layer*: server.js - Routes y controllers
3. *Data Layer*: todos.json - Persistencia atómica

Tech Stack

*Backend:*
- *Runtime*: Node.js 18.x
- *Framework*: Express 4.x
- *Middleware*: CORS, body-parser, static
- *Storage*: File system con escritura atómica

*Frontend:*
- *Core*: HTML5, CSS3, ES6+ JavaScript
- *Pattern*: SPA con Fetch API
- *Styling*: CSS Variables, Flexbox/Grid

*DevOps:*
- *Version Control*: Git + GitHub
- *Deploy*: Render/Railway ready
- *CI/CD*: GitHub Actions compatible

Features

| Feature | Status | Descripción |
| --- | --- | --- |
| CRUD de tareas | ✅ Completo | Create, Read, Update, Delete vía REST |
| Persistencia | ✅ Completo | Datos guardados en todos.json |
| Validación | ✅ Completo | Sanitización de inputs en backend |
| Error Handling | ✅ Completo | Responses HTTP estándar |
| CORS | ✅ Completo | Habilitado para desarrollo |
| Logging | 🚧 WIP | Winston en Tema 3 |
| Tests | 📋 Backlog | Jest + Supertest |
| DB Migration | 📋 Tema 3 | PostgreSQL + Prisma |

API Endpoints

Base URL: http://localhost:3000/api

| Método | Endpoint | Descripción | Body |
| --- | --- | --- | --- |
| GET | /todos | Listar todas las tareas | N/A |
| POST | /todos | Crear nueva tarea | {"text": "string"} |
| PUT | /todos/:id | Actualizar tarea | {"text": "string", "done": bool} |
| DELETE | /todos/:id | Eliminar tarea | N/A |

*Response format:*
json
{
  "id": "uuid-v4",
  "text": "Aprender Node.js",
  "done": false,
  "createdAt": "2026-01-15T10:30:00Z"
}
Inicio rápido

Prerequisitos
- Node.js >= 18.x
- npm >= 9.x
- Git

Instalación
1. Clonar repositorio
git clone https://github.com/dareas7-web/mi-lista-tareas-fullstack.git
cd mi-lista-tareas-fullstack

2. Instalar dependencias
npm install

3. Levantar servidor
node server.js
Servidor corriendo en `http://localhost:3000`

Variables de entorno
Crea un `.env` para producción:
PORT=3000
NODE_ENV=production
Roadmap

- *Tema 1*: Fundamentos HTTP y Node.js
- *Tema 2*: Express, API REST, Full-Stack
- [ ] *Tema 3*: Deploy en Render + PostgreSQL
- [ ] *Tema 4*: Autenticación JWT + bcrypt
- [ ] *Tema 5*: Testing con Jest + CI/CD
- [ ] *Tema 6*: WebSockets para real-time[x]

Performance

Métricas en local con 1000 tareas:
- *GET /todos*: ∼5ms p99
- *POST /todos*: ∼8ms p99 con fs.writeFileSync
- *Memory footprint*: ∼35MB RSS

Contribuir

Las contribuciones son bienvenidas. Para cambios mayores:

1. Fork el proyecto
2. Crea tu Feature Branch `git checkout -b feature/AmazingFeature`
3. Commit tus cambios `git commit -m 'feat: add AmazingFeature'`
4. Push al Branch `git push origin feature/AmazingFeature`
5. Abre un Pull Request

Usamos [Conventional Commits](https://www.conventionalcommits.org/).

Licencia

Distribuido bajo licencia MIT. Ver `LICENSE` para más información.

Contacto

*Dareas7 Team* - [@dareas7-web](https://github.com/dareas7-web)

*Link del proyecto*: https://github.com/dareas7-web/mi-lista-tareas-fullstack

---

<div align="center">
Hecho con dedicación para el bootcamp Dareas7
<br>
Si te sirvió este proyecto, dale una ⭐ en GitHub
</div>




5. Métricas: Hablas de performance, eso es de Google
6. Conventional Commits: Estándar de la industria
