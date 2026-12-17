# Biblioteca Shiro

Biblioteca Shiro es una aplicación web desarrollada con React que permite explorar un catálogo de libros, consultar su disponibilidad, filtrar ejemplares por género literario y visualizar los préstamos asociados a los usuarios de una biblioteca.

El proyecto integra tecnologías avanzadas de desarrollo frontend, gestión centralizada de estado, consumo de APIs simuladas, pruebas automatizadas y herramientas de calidad de código.

## Información académica

- **Asignatura:** Desarrollo Frontend II
- **Sigla:** PFY2202
- **Evaluación:** Examen Final Transversal (EFT)
- **Desarrollador:** Francisco Villarzú Miraglia

## Enlaces del proyecto

- [Repositorio de GitHub](https://github.com/PanshoOw/biblioteca-shiro)
- [Aplicación desplegada en GitHub Pages](https://panshoow.github.io/biblioteca-shiro/)
- [GitHub Actions](https://github.com/PanshoOw/biblioteca-shiro/actions)

## Funcionalidades

- Página de inicio.
- Consulta de un catálogo de seis libros.
- Clasificación por género literario.
- Filtrado dinámico de libros.
- Límite de diez libros por género.
- Visualización de autores e identificadores ISBN.
- Consulta de ejemplares disponibles y prestados.
- Identificación de lectores asociados a préstamos activos.
- Consulta de usuarios y sus préstamos mediante GraphQL.
- Visualización de fechas de préstamo, vencimiento y devolución.
- Clasificación de préstamos vigentes, vencidos y devueltos.
- Gestión centralizada del estado mediante Redux Toolkit.
- Conservación del filtro durante la navegación.
- Manejo de estados de carga y errores.
- Reintento de solicitudes.
- Navegación mediante React Router.
- Página personalizada de error 404.
- Diseño responsivo mediante Tailwind CSS.

## Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| React 19 | Desarrollo de componentes y vistas |
| Vite 8 | Entorno de desarrollo y compilación |
| Tailwind CSS 4 | Estilos y diseño responsivo |
| React Router | Navegación entre páginas |
| Redux Toolkit | Gestión centralizada del estado |
| RTK Query | Consumo y almacenamiento temporal de datos REST |
| Apollo Client | Consumo de consultas GraphQL |
| GraphQL | Consulta estructurada de usuarios y préstamos |
| Mock Service Worker | Simulación de servicios REST y GraphQL |
| Jest | Pruebas unitarias y de integración |
| React Testing Library | Pruebas de componentes e interfaces |
| Cypress | Pruebas end-to-end |
| Istanbul | Instrumentación de código |
| NYC | Generación de informes de cobertura E2E |
| ESLint | Análisis estático y calidad de código |
| GitHub Actions | Integración y despliegue automatizados |
| GitHub Pages | Publicación de la aplicación |

## Requisitos

- Node.js 24.
- npm.
- Git.
- Un navegador compatible con Service Workers.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/PanshoOw/biblioteca-shiro.git
```

Ingresar al directorio del proyecto:

```bash
cd biblioteca-shiro
```

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173/

## Navegación

La aplicación utiliza React Router con HashRouter para garantizar la navegación en entornos de alojamiento estático.

| Ruta | Descripción |
|---|---|
| `#/` | Página de inicio |
| `#/catalogo` | Catálogo y filtro de libros |
| `#/usuarios` | Usuarios y préstamos |
| Cualquier otra ruta | Página de error 404 |

## Arquitectura y gestión del estado

La aplicación se organiza en componentes reutilizables, páginas, servicios, utilidades, configuración de estado y servicios simulados.

Redux Toolkit administra el filtro de género literario mediante un slice independiente.

RTK Query gestiona las solicitudes REST, el almacenamiento temporal de sus resultados y los estados asociados a las consultas.

Apollo Client administra las consultas GraphQL y su almacenamiento en caché mediante InMemoryCache.

Esta organización permite separar la presentación, la lógica de negocio y la comunicación con los servicios simulados.

## API REST simulada

La API REST se implementa mediante Mock Service Worker y permite consultar el catálogo de libros.

### Endpoint

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/libros` | Obtiene el catálogo y la disponibilidad de los libros |

Cada libro contiene información sobre:

- Identificador.
- Título.
- Autor.
- Género literario.
- ISBN.
- Cantidad de ejemplares.
- Ejemplares disponibles.
- Ejemplares prestados.
- Lectores asociados a préstamos activos.

La disponibilidad se calcula utilizando los préstamos que todavía no registran una fecha de devolución.

RTK Query valida las respuestas recibidas y administra los estados de carga, error y reintento.

En GitHub Pages, las solicitudes utilizan la ruta base correspondiente al repositorio.

## API GraphQL simulada

La API GraphQL permite consultar los usuarios de la biblioteca junto con sus préstamos asociados.

### Endpoint

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/graphql` | Consulta usuarios, préstamos y libros relacionados |

### Consulta principal

```graphql
query ObtenerUsuarios {
  usuarios {
    id
    nombre
    prestamos {
      id
      fechaPrestamo
      fechaLimite
      fechaDevolucion
      libro {
        id
        titulo
        autor
        isbn
      }
    }
  }
}
```

El esquema GraphQL define los tipos Libro, Prestamo y Usuario, permitiendo resolver las relaciones entre los datos simulados.

Apollo Client realiza la consulta y administra los estados de carga, error y actualización de información.

### Estados de los préstamos

| Estado | Condición |
|---|---|
| Vigente | Préstamo sin devolución cuya fecha límite no ha vencido |
| Vencido | Préstamo sin devolución cuya fecha límite ha vencido |
| Devuelto | Préstamo que registra una fecha de devolución |

El cálculo de vencimiento considera la zona horaria de Chile continental.

## Estructura del proyecto

```text
biblioteca-shiro/
├── .github/
│   └── workflows/
├── cypress/
│   ├── e2e/
│   └── support/
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   ├── graphql/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── components/
│   ├── helpers/
│   ├── integration/
│   ├── pages/
│   ├── services/
│   ├── store/
│   └── utils/
├── .gitignore
├── .nycrc.json
├── cypress.config.js
├── eslint.config.js
├── index.html
├── jest.config.js
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Pruebas unitarias y de integración

Las pruebas automatizadas se implementan mediante Jest, React Testing Library y Mock Service Worker.

Se verifican los siguientes comportamientos:

- Filtrado de libros por género.
- Límite de libros por género.
- Formato de fechas.
- Cálculo de los estados de los préstamos.
- Construcción de las URL de las APIs.
- Actualización del estado de Redux.
- Renderizado de tarjetas de libros, usuarios y préstamos.
- Consumo de la API REST.
- Consumo de la API GraphQL.
- Estados de carga y error.
- Reintento de solicitudes.
- Navegación entre páginas.
- Página de error 404.

### Ejecutar las pruebas

```bash
npm test
```

### Generar el informe de cobertura

```bash
npm run test:coverage
```

### Resultados de Jest

| Indicador | Resultado |
|---|---:|
| Suites ejecutadas | 12 |
| Suites aprobadas | 12 |
| Pruebas ejecutadas | 58 |
| Pruebas aprobadas | 58 |
| Pruebas fallidas | 0 |

### Cobertura obtenida

| Métrica | Cobertura |
|---|---:|
| Sentencias | 93,80 % |
| Ramas | 96,80 % |
| Funciones | 92,85 % |
| Líneas | 93,80 % |

La configuración de Jest establece un umbral mínimo del 90 % en las cuatro métricas.

Los resultados obtenidos superan el mínimo del 70 % solicitado en la evaluación.

El informe HTML se genera en:

```text
coverage/index.html
```

## Pruebas end-to-end

Cypress permite verificar el comportamiento de la aplicación en un navegador, comprobando la interacción entre sus componentes, el estado global y los servicios simulados.

Las pruebas realizadas comprueban:

1. Inicio de la aplicación, activación del Service Worker y recarga de la página.
2. Consulta y presentación de los seis libros del catálogo.
3. Filtrado de libros por género literario.
4. Conservación del filtro mediante Redux durante la navegación.
5. Consulta de usuarios y estados de sus préstamos mediante GraphQL.
6. Verificación de las respuestas de las APIs REST y GraphQL.
7. Navegación hacia una ruta inexistente y retorno al inicio.
8. Adaptación del catálogo a dispositivos móviles.
9. Manejo de errores durante el inicio del Service Worker.

### Ejecutar Cypress

Iniciar el servidor de desarrollo con instrumentación de cobertura:

```bash
npm run dev:e2e
```

En una segunda terminal, ejecutar:

```bash
npm run test:e2e
```

También es posible utilizar Microsoft Edge, siempre que se encuentre instalado:

```bash
npm run test:e2e -- --browser edge
```

Para utilizar la interfaz interactiva de Cypress:

```bash
npm run test:e2e:open
```

### Generar y consultar la cobertura E2E

```bash
npm run coverage:e2e
```

El informe HTML se genera en:

```text
coverage-e2e/index.html
```

La instrumentación se activa únicamente en el modo de desarrollo E2E, evitando incorporar código de medición en la compilación de producción.

### Resultados de Cypress

| Indicador | Resultado |
|---|---:|
| Navegador utilizado localmente | Microsoft Edge 159 |
| Modalidad | Headless |
| Archivos de pruebas | 1 |
| Pruebas ejecutadas | 9 |
| Pruebas aprobadas | 9 |
| Pruebas fallidas | 0 |
| Pruebas omitidas | 0 |

### Cobertura obtenida

| Métrica | Cobertura |
|---|---:|
| Sentencias | 93,26 % |
| Ramas | 82,75 % |
| Funciones | 91,48 % |
| Líneas | 94,11 % |

La configuración de cobertura end-to-end establece un umbral mínimo del 51 % en las cuatro métricas.

Los resultados obtenidos superan el mínimo del 50 % solicitado en la evaluación.

## Resumen general de pruebas

| Métrica | Jest | Cypress |
|---|---:|---:|
| Sentencias | 93,80 % | 93,26 % |
| Ramas | 96,80 % | 82,75 % |
| Funciones | 92,85 % | 91,48 % |
| Líneas | 93,80 % | 94,11 % |
| Pruebas aprobadas | 58/58 | 9/9 |

**Total: 67 pruebas automatizadas aprobadas.**

Las coberturas de Jest y Cypress se generan de manera independiente.

Jest permite comprobar el servidor simulado utilizado en Node.js, mientras que Cypress complementa estas pruebas mediante la ejecución del punto de entrada de la aplicación y el Service Worker en un navegador.

Por este motivo, determinados archivos presentan diferentes porcentajes de cobertura según la herramienta utilizada.

## Calidad de código

El proyecto utiliza ESLint para identificar errores de programación, problemas relacionados con React y uso incorrecto de variables.

Ejecutar el análisis estático:

```bash
npm run lint
```

Resultado de la validación local:

- 0 errores.
- 0 advertencias.

### Compilación de producción

```bash
npm run build
```

La compilación genera los archivos optimizados en el directorio `dist/`.

La compilación de producción se completó exitosamente.

### Auditoría de dependencias

```bash
npm audit --omit=dev
```

La auditoría local de las dependencias de producción registró cero vulnerabilidades.

## Integración y despliegue automatizados

El proyecto incorpora un workflow de GitHub Actions ubicado en:

```text
.github/workflows/calidad-y-despliegue.yml
```

El workflow está configurado para realizar las siguientes operaciones:

1. Obtener el código fuente.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Ejecutar ESLint.
5. Ejecutar Jest y verificar su cobertura.
6. Ejecutar Cypress y verificar su cobertura.
7. Almacenar los informes de cobertura como artefactos.
8. Auditar las dependencias de producción.
9. Compilar la aplicación.
10. Publicar en GitHub Pages si las validaciones son exitosas.

La automatización de Cypress utiliza Electron como navegador en el entorno de integración continua.

## Evidencias

### Pruebas unitarias y de integración

![Resultados de Jest](evidencias/01-jest-pruebas.png)

### Cobertura de Jest

![Cobertura en terminal](evidencias/02-jest-cobertura.png)

![Informe HTML de Jest](evidencias/03-jest-reporte-html.png)

### Calidad de código y compilación

![ESLint y compilación](evidencias/04-eslint-build.png)

### Página de inicio

![Página de inicio](evidencias/05-web-inicio.png)

### Catálogo de libros

![Catálogo de libros](evidencias/06-web-catalogo.png)

### Filtrado por género literario

![Filtrado por poesía](evidencias/07-web-filtro-poesia.png)

### Usuarios y préstamos

![Usuarios y préstamos](evidencias/08-web-usuarios-prestamos.png)

### Diseño responsivo

![Diseño responsivo](evidencias/09-web-diseño-responsivo.png)

### API REST

![Respuesta API REST](evidencias/10-web-api-rest.png)

### API GraphQL

![Respuesta API GraphQL](evidencias/11-web-api-graphql.png)

### Pruebas end-to-end

![Resultados de Cypress](evidencias/12-cypress.png)

### Cobertura de Cypress

![Informe de cobertura Cypress](evidencias/13-cobertura-cypress.png)

## Limitaciones y oportunidades de mejora

- Los datos se encuentran simulados mediante Mock Service Worker.
- La aplicación no requiere un servidor backend ni una base de datos externa.
- Actualmente, la aplicación permite consultar libros y préstamos, sin incorporar operaciones de creación, modificación o eliminación.
- Los filtros se conservan durante la navegación, pero no después de recargar completamente la aplicación.
- Como extensión futura, podría incorporarse un sistema de autenticación, persistencia de datos y gestión de préstamos en tiempo real.

## Autor

Desarrollado por Francisco Villarzú Miraglia.

Proyecto académico correspondiente al Examen Final Transversal de Desarrollo Frontend II.