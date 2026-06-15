# Prompts JRG — LTI Frontend Exercise

Documento de prompts utilizados durante el desarrollo de las tareas de frontend del sistema LTI (Talent Tracking System). Cada entrada incluye el prompt optimizado y el resultado obtenido.

---

## Prompt 1: Generación de documentación CLAUDE.md

**Objetivo**: Generar un fichero `CLAUDE.md` completo y optimizado para uso con asistentes de IA, que sirva como contexto persistente en futuras conversaciones de desarrollo, reduciendo el consumo de tokens y mejorando la precisión de las respuestas.

### Prompt

```
Analiza este proyecto frontend en profundidad y genera un archivo CLAUDE.md completo,
optimizado para uso con IA como contexto de conversación.

ANÁLISIS PREVIO OBLIGATORIO (ejecutar antes de escribir):
- Leer todos los ficheros de configuración: package.json, tsconfig.json, vite/webpack config, eslint, prettier, etc.
- Examinar la estructura de carpetas completa
- Identificar patrones de código existentes: naming, estructura de componentes, gestión de estado
- Detectar convenciones implícitas en el código ya escrito (no inventar)

SECCIONES REQUERIDAS EN EL CLAUDE.md:

1. Stack y versiones exactas
   - Tecnologías, frameworks y librerías con versiones precisas
   - Sin suposiciones: solo lo que aparece en package.json

2. Arquitectura y estructura
   - Mapa de carpetas con propósito de cada directorio
   - Organización del código (feature-based, layer-based, etc.)
   - Flujo de datos y gestión de estado

3. Convenciones de código
   - Naming de ficheros, componentes, funciones y variables
   - Únicamente patrones en uso activo en el código existente
   - Incluir ejemplos reales extraídos del código (no inventados)

4. Comandos esenciales
   - Dev, build, test, lint — comandos exactos del proyecto

5. Reglas para nuevas features
   - Dónde crear cada tipo de fichero
   - Qué patrones replicar
   - Anti-patterns detectados a evitar

6. Contexto del dominio
   - Propósito de la aplicación y usuario objetivo
   - Entidades y modelos de datos clave

7. Restricciones y decisiones técnicas no obvias
   - Decisiones de arquitectura con justificación
   - Comportamientos que podrían confundirse con bugs

CRITERIOS DE FORMATO:
- Redactar para una IA, no para un humano: denso, preciso, sin texto de relleno
- Usar ejemplos de código reales del proyecto (copiados literalmente)
- Máximo 400 líneas — priorizar lo que mayor ahorro de tokens genera en futuros prompts
- Ante ambigüedades, preguntar antes de asumir
```

### Resultado

Fichero `CLAUDE.md` generado en la raíz del repositorio con la siguiente información:

**Proyecto analizado**: LTI (Talent Tracking System) — plataforma web de gestión de reclutamiento HR

**Stack identificado**:
- React 18.3.1 + React Router DOM 6.23.1
- TypeScript 4.9.5 — codebase mixto JS/TS (migración en curso)
- React Bootstrap 2.10.2 + Bootstrap 5.3.3
- Create React App 5.0.1 (react-scripts)
- Backend: Express.js + Prisma ORM 5.14 + PostgreSQL

**Issues críticos detectados durante el análisis**:
| Issue | Descripción |
|-------|-------------|
| Dependencia ausente | `axios` importado en `candidateService.js` pero no declarado en `package.json` |
| URL hardcodeada | `http://localhost:3010` en múltiples ficheros, sin variable de entorno |
| Dead code | `candidateService.js` no importado en ningún componente |
| Duplicación | Lógica de upload repetida en `FileUploader.js` y `candidateService.js` |
| Fichero huérfano | `App.tsx` (stub CRA) coexiste con `App.js` (entry real) |

---

## Prompt 2: Implementación de vista Kanban de candidatos por posición

**Objetivo**: Desarrollar la página `/positions/:id` como un tablero Kanban interactivo que muestre los candidatos de una posición distribuidos en columnas según su fase del proceso de selección, con soporte para drag & drop entre columnas.

### Prompt

```
Implementa la página "Position Kanban" en el frontend React existente del proyecto LTI.

DESCRIPCIÓN FUNCIONAL:
Tablero Kanban en la ruta /positions/:id que muestra los candidatos de una posición
organizados en columnas según la fase del proceso de entrevistas. El usuario puede
mover candidatos entre fases arrastrando las tarjetas.

REQUISITOS DE DISEÑO:
- Cabecera con título de la posición y flecha de retroceso hacia /positions
- Una columna por cada fase del proceso (número dinámico, datos desde API)
- Tarjeta por candidato con: nombre completo y puntuación media (círculos verdes ●)
- Drag & drop funcional para reubicar candidatos entre columnas
- Diseño responsive: columnas en horizontal (desktop) y apiladas (móvil)

ENDPOINTS DE BACKEND DISPONIBLES:
- GET /position/:id/interviewflow
  Respuesta: { interviewFlow: { positionName, interviewFlow: { interviewSteps: [{id, name, orderIndex}] } } }

- GET /position/:id/candidates
  Respuesta: [{ id, fullName, currentInterviewStep, averageScore, applicationId }]

- PUT /candidates/:candidateId
  Body: { applicationId: string, currentInterviewStep: string (stepId) }
  Acción: persiste el cambio de fase en base de datos

STACK Y RESTRICCIONES DEL PROYECTO:
- React 18 + TypeScript + React Bootstrap 2.10 + React Router 6
- Bundler: Create React App (entry point: App.js, no App.tsx)
- Librería DnD a instalar: @dnd-kit/core + @dnd-kit/utilities
- Sin Redux ni Context — estado local con useState
- URL base API extraída a constante: process.env.REACT_APP_API_URL || 'http://localhost:3010'

CAMBIOS REQUERIDOS EN FICHEROS EXISTENTES:
- services/candidateService.js: eliminar axios (no instalado), migrar a fetch nativo,
  añadir getInterviewFlow(), getCandidates(), updateCandidateStage()
- components/Positions.tsx: añadir id al tipo Position y mockPositions,
  conectar botón "Ver proceso" con navigate('/positions/:id')
- App.js: registrar nueva ruta /positions/:id → <PositionKanban />

NUEVO FICHERO:
- components/PositionKanban.tsx: componente principal del Kanban

COMPORTAMIENTO ESPERADO:
- Carga datos reales desde API al montar el componente
- Fallback a datos mock si el backend no está disponible (para desarrollo offline)
- Actualización optimista del estado local al arrastrar (sin esperar respuesta API)
- Persistencia en base de datos mediante PUT al soltar una tarjeta
```

### Resultado

**Ficheros modificados/creados**:

| Fichero | Cambio |
|---------|--------|
| `frontend/src/components/PositionKanban.tsx` | Creado — componente Kanban completo |
| `frontend/src/components/Positions.tsx` | IDs en mock data + navegación "Ver proceso" |
| `frontend/src/services/candidateService.js` | Migración axios→fetch + 3 nuevos endpoints |
| `frontend/src/App.js` | Ruta `/positions/:id` registrada |
| `frontend/package.json` | Añadidos `@dnd-kit/core` y `@dnd-kit/utilities` |
| `backend/.env` | `DATABASE_URL` con puerto 5433 explícito (dotenv no expande `${VAR}`) |

**Arquitectura del componente PositionKanban**:
- `DndContext` con `PointerSensor` (activación a 5px para evitar drag accidental)
- `KanbanColumn`: columna droppable con `useDroppable` por `step.id`
- `CandidateCard`: tarjeta draggable con `useDraggable` por `candidate.fullName`
- `CandidateCardOverlay`: preview visual durante el arrastre (`DragOverlay`)
- Estados: `loading`, `error`, `activeCandidate` para gestión de UX

**Decisiones técnicas**:
- `fullName` como identificador de drag (la API sí devuelve `id` y `applicationId` en producción)
- Actualización optimista: estado local cambia inmediatamente, PUT a API en paralelo
- Mock data como fallback en el `catch` del fetch inicial — permite desarrollo sin backend

**Incidencias resueltas durante la implementación**:
| Problema | Causa raíz | Solución |
|----------|------------|----------|
| Kanban mostraba mock siempre con backend activo | Ruta del backend `/position` (singular) vs `/positions` (plural) en frontend | Corregir URL en `candidateService.js` |
| Error 404 en interviewflow | Case mismatch: `/interviewFlow` vs `/interviewflow` | Normalizar a lowercase |
| Prisma conectaba a puerto 5432 ignorando `.env` | `dotenv` no expande interpolación `${VAR}` en valores | URL completa hardcodeada en `DATABASE_URL` |
| Response format incorrecto | Wrapper extra `{ interviewFlow: { ... } }` no documentado en spec | Ajustar desestructuración en el componente |
| PUT no persistía | URL incluía `/stage` (no existe) y usaba `applicationId` en lugar de `candidateId` | Corregir a `PUT /candidates/:candidateId` con `applicationId` en body |

**Validación**:
- `npx tsc --noEmit` → 0 errores TypeScript
- `npm run build` → compilación exitosa (160KB bundle)
- Drag & drop funcional con persistencia verificada (recarga confirma cambio de fase)

---

## Prompt 3: Cobertura de tests para el componente Kanban y capa de servicios

**Objetivo**: Implementar tests unitarios para el componente `PositionKanban` y el servicio `candidateService`, cubriendo los casos de uso principales: renderizado, carga de datos, fallback a mock y contrato de la capa de comunicación con la API.

### Prompt

```
Añade cobertura de tests unitarios al proyecto frontend LTI siguiendo buenas prácticas.

ALCANCE:
- Componente: src/components/PositionKanban.tsx
- Servicio: src/services/candidateService.js

STACK DE TESTING DISPONIBLE (ya instalado):
- Jest (script "test" en package.json apunta a "jest --config jest.config.js")
- @testing-library/react 13.4.0
- @testing-library/jest-dom 5.17.0
- @testing-library/user-event 13.5.0
- @types/jest 27.5.2

PROBLEMA EN LA CONFIGURACIÓN ACTUAL:
El script "test" apunta a "jest --config jest.config.js" pero ese fichero no existe.
Crear jest.config.js compatible con el proyecto (CRA + TypeScript + @dnd-kit ESM).

CONFIGURACIÓN REQUERIDA (jest.config.js):
- testEnvironment: jsdom
- setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts']
- transform: babel-jest con presets @babel/preset-env, @babel/preset-react (runtime: automatic), @babel/preset-typescript
- moduleNameMapper: CSS → styleMock.js, imágenes → fileMock.js
- transformIgnorePatterns: permitir transformación de @dnd-kit (usa ESM)

FICHEROS DE SOPORTE A CREAR:
- src/setupTests.ts → import '@testing-library/jest-dom'
- src/__mocks__/styleMock.js → module.exports = {}
- src/__mocks__/fileMock.js → module.exports = 'test-file-stub'

TESTS DEL COMPONENTE (PositionKanban.test.tsx):
Mockear completamente @dnd-kit/core y @dnd-kit/utilities para aislar el componente del DnD.
Mockear candidateService con jest.fn().
Cubrir los siguientes casos:
1. Spinner visible al montar (antes de que resuelvan las promesas)
2. Nombre de posición renderizado tras carga exitosa
3. Una columna por cada interviewStep recibido
4. Candidatos visibles en el tablero tras carga
5. Fallback a datos mock cuando la API lanza error
6. getInterviewFlow y getCandidates llamados con el id correcto de la URL

TESTS DEL SERVICIO (candidateService.test.js):
Mockear global.fetch con jest.fn().
Cubrir los siguientes casos:
- getInterviewFlow: URL correcta, error en respuesta no-ok
- getCandidates: URL correcta, error en respuesta no-ok
- updateCandidateStage: método PUT, URL con candidateId, body con applicationId y currentInterviewStep como strings, error en respuesta no-ok

CRITERIOS DE CALIDAD:
- Sin tests de implementación interna (no acoplar a setState, hooks internos)
- Assertions sobre comportamiento observable: texto en pantalla, llamadas a fetch
- Mensajes de error en español (coherente con el proyecto)
- beforeEach con jest.clearAllMocks() para evitar contaminación entre tests
- waitFor() para assertions sobre estado asíncrono
```

### Resultado

**Ficheros creados**:

| Fichero | Contenido |
|---------|-----------|
| `frontend/jest.config.js` | Configuración Jest con babel transform y moduleNameMapper |
| `frontend/src/setupTests.ts` | Import de @testing-library/jest-dom |
| `frontend/src/__mocks__/styleMock.js` | Mock de ficheros CSS |
| `frontend/src/__mocks__/fileMock.js` | Mock de ficheros de imagen |
| `frontend/src/components/PositionKanban.test.tsx` | 6 tests del componente |
| `frontend/src/services/candidateService.test.js` | 6 tests del servicio |

**Resultado de ejecución**:
```
Test Suites: 2 passed, 2 total
Tests:       12 passed, 12 total
```

**Incidencias resueltas**:
| Problema | Causa | Solución |
|----------|-------|----------|
| `Unknown option "setupFilesAfterFramework"` | Nombre incorrecto de clave jest | `setupFilesAfterEnv` es el nombre correcto en Jest 27+ |
| `Unable to find role "status"` en spinner | react-bootstrap Spinner no propaga `role` en jsdom | Query por clase CSS: `container.querySelector('.spinner-border')` |
| Warnings `act()` en consola | Incompatibilidad React 18 con `@testing-library/react` 13 | No requiere fix — warnings informativos, no fallan tests |

---

## Prompt 4: Corrección de consistencia de datos y estado vacío en la vista Kanban

**Objetivo**: Resolver la inconsistencia entre los datos mock de la página de Posiciones y los datos reales del backend, garantizando que la navegación hacia el Kanban de una posición siempre muestre información coherente. Añadir además un estado vacío informativo cuando una posición no tiene fases de entrevista definidas.

### Prompt

```
Corrige la inconsistencia de datos entre la página de Posiciones y la vista Kanban
del proyecto LTI.

PROBLEMA DETECTADO:
La página Positions.tsx muestra datos mock con IDs y nombres de posición que no
coinciden con los datos reales de la base de datos:
- Mock: id:1 "Senior Backend Engineer", id:2 "Junior Android Engineer", id:3 "Product Manager"
- BD real: id:1 "Software Engineer", id:2 "Data Scientist", id:3 no existe

Como consecuencia:
- Al navegar a /positions/1, el Kanban carga "Software Engineer" (inconsistente con el título
  mostrado en la lista)
- Al navegar a /positions/3, la API falla y el Kanban muestra el mock fallback
  "Senior Backend Engineer" (totalmente incorrecto)

RESTRICCIÓN:
No existe endpoint GET /positions en el backend. La solución debe ser únicamente frontend.

CAMBIOS REQUERIDOS:

1. Positions.tsx — actualizar mockPositions:
   - Eliminar la posición con id:3 (no existe en base de datos)
   - Corregir id:1: title → "Software Engineer"
   - Corregir id:2: title → "Data Scientist"
   - Actualizar el filtro de Manager para eliminar la opción huérfana

2. PositionKanban.tsx — añadir estado vacío:
   - Cuando steps.length === 0 tras cargar datos correctamente, mostrar un
     <Alert variant="info"> con el mensaje "No hay fases definidas para esta posición."
   - Ubicar el Alert dentro del DndContext, sustituyendo el <Row> de columnas
   - Eliminar el estado [error, setError] que nunca se utiliza (dead state):
     el catch ya usa datos mock como fallback en lugar de establecer error

CRITERIO DE ACEPTACIÓN:
- Los títulos en Positions.tsx coinciden exactamente con los devueltos por
  GET /position/:id/interviewflow
- Navegar a una posición sin fases muestra mensaje informativo en lugar de tablero vacío
- Sin advertencias TypeScript (TS6133) por variables declaradas y no leídas
```

### Resultado

**Ficheros modificados**:

| Fichero | Cambio |
|---------|--------|
| `frontend/src/components/Positions.tsx` | Mock alineado con BD: 2 posiciones reales, títulos corregidos, filtro actualizado |
| `frontend/src/components/PositionKanban.tsx` | Estado vacío con `<Alert>` + eliminación de dead state `error` |

**Consistencia tras el cambio**:

| Posición en lista | ID navegado | Nombre en Kanban | Fases |
|-------------------|-------------|------------------|-------|
| Software Engineer | /positions/1 | Software Engineer | 3 (Initial Screening, Technical Interview, Manager Interview) |
| Data Scientist | /positions/2 | Data Scientist | 0 → muestra "No hay fases definidas" |

**Incidencias resueltas**:
| Problema | Causa raíz | Solución |
|----------|------------|----------|
| Kanban mostraba mock "Senior Backend Engineer" al navegar a posición 3 | id:3 no existe en BD → API falla → fallback mock con nombre incorrecto | Eliminar posición 3 del mock de Positions.tsx |
| Títulos inconsistentes entre lista y Kanban | Mock con nombres inventados, IDs no alineados con BD | Corregir títulos para que coincidan con respuesta real de la API |
| Warning TS6133 `setError` declarado sin uso | Estado `error` nunca se asignaba (catch usa mock, no setError) | Eliminar estado completo y el bloque `if (error)` asociado |

---
