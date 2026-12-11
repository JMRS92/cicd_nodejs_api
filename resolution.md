# Resolución Reto 1 · Mi primer workflow: ¡hola, GitHub!

## Evidencias de ejecución

- **Run fallo:** https://github.com/JMRS92/cicd_nodejs_api/actions/runs/44518047889
- **Run exitoso:** https://github.com/JMRS92/cicd_nodejs_api/actions/runs/44519411793

## Explicación

- En sistemas operativos Linux/Unix y entornos de CI/CD, un código de salida distinto de cero (`exit 1`) indica que el proceso ha terminado de forma anormal debido a un error genérico, a diferencia del código `0`, que representa una ejecución exitosa.
- Cuando un comando devuelve un código de error, GitHub Actions interpreta inmediatamente que el paso ha fallado, marca el job en rojo e interrumpe de forma automática la ejecución de los pasos posteriores (_fail-fast_).

---

# Resolución Reto 2 · Mi primera integración continua (CI)

## Enlace del workflow `ci.yml`

- https://github.com/JMRS92/cicd_nodejs_api/actions/workflows/ci.yml

### 1. ¿Por qué `npm ci` usa el lockfile?

- Garantiza una instalación determinista y exacta: instala estrictamente las versiones y hashes bloqueados en `package-lock.json`, asegurando que el entorno de CI sea 100 % idéntico al local y evitando que se instalen versiones imprevistas.

### 2. ¿Por qué no debemos eliminar un test para conseguir un check verde?

- Porque enmascara el error en lugar de resolverlo. Eliminar una prueba permite que código defectuoso pase a producción y destruye la red de seguridad contra futuros fallos (regresiones). Si falla, se corrige el código, no se borra el test.

### 3. ¿Qué pasa con los pasos siguientes si `lint` falla?

- Se cancelan automáticamente (_skipped_) y no se ejecutan. Por defecto, ante un código de salida distinto de cero, GitHub Actions detiene de inmediato el job (_fail-fast_) para ahorrar tiempo y recursos de computación.

---

# Resolución Reto 3 · Ramas y pull requests: protege `main`

### 1. ¿En qué se diferencia un `push` en tu rama de fusionar a `main`?

- **Push en tu rama:** Sube tus cambios a un entorno de trabajo aislado en el repositorio remoto. No altera la rama principal ni afecta al trabajo del resto del equipo.
- **Fusionar a `main` (_merge_):** Integra el código en la rama troncal y definitiva del proyecto, incorporando los cambios a la versión oficial y estable que se despliega.

### 2. ¿Por qué es mejor evitar los cambios directos en producción?

- **Ausencia de red de seguridad:** Evita la ejecución de los controles automáticos de calidad del CI (_linters_, pruebas unitarias y de integración).
- **Riesgo de interrupción del servicio:** Un error de sintaxis o de lógica impacta de inmediato y de forma directa en los usuarios finales.
- **Pérdida de revisión y trazabilidad:** Se prescinde de la revisión por pares (_code review_) y se complica el rastreo o la reversión ágil de versiones en caso de incidentes.

---

# Resolución Reto 4 · Pruebas con PostgreSQL real y cobertura

## 1. Ejecución de pruebas de integración (`npm run test:integration`)

```powershell
PS C:\Users\A8Alumno11\Documents\ArqNube\ci\cicd_nodejs_api> npm run test:integration

> tasks-api-cicd@1.0.0 test:integration
> node --test test/integration/*.test.js

✔ la API de datos funciona con PostgreSQL real (17833.1873ms)
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 18447.8504
```

## 2. Ejecución de cobertura (`npm run coverage`)

```powershell
PS C:\Users\A8Alumno11\Documents\ArqNube\ci\cicd_nodejs_api> npm run coverage

> tasks-api-cicd@1.0.0 coverage
> c8 --check-coverage --lines 75 --branches 65 npm test

> tasks-api-cicd@1.0.0 test
> npm run test:unit && npm run test:integration

> tasks-api-cicd@1.0.0 test:unit
> node --test test/unit/*.test.js

✔ rechaza título vacío (0.8596ms)
✔ recorta título y crea tarea (0.2482ms)
✔ completa tarea y da 404 para la inexistente (0.8929ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 73.5701

> tasks-api-cicd@1.0.0 test:integration
> node --test test/integration/*.test.js

✔ la API de datos funciona con PostgreSQL real (2906.7678ms)
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 3588.037
```

### Resultados de cobertura (`c8`)

| File              | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s |
| :---------------- | :-----: | :------: | :-----: | :-----: | :---------------: |
| All files         |   100   |    96    |  88.23  |   100   |         —         |
| `repositories.js` |   100   |  93.33   |  83.33  |   100   |       `50`        |
| `taskService.js`  |   100   |   100    |   100   |   100   |         —         |

> **Nota:** La línea 50 de `repositories.js` aparece como rama/línea no cubierta en el informe.

## 3. Evidencias y enlaces

- **Descarga del artefacto de cobertura:** https://github.com/JMRS92/cicd_nodejs_api/actions/runs/47065337818/artifacts/15698363069

- **Registro del error en consulta SQL (GitHub Actions):** https://github.com/JMRS92/cicd_nodejs_api/actions/runs/46006054458/job/140529587551#step:5:85

> **Nota:** Copiar los enlaces en un buscador si no funciona con solo darle ctrl + clic

---

# Resolución Reto 5 · Documentación automática en GitHub Pages

## Parte 1. Probarlo en local

```powershell
PS C:\Users\A8Alumno11\Documents\ArqNube\ci\cicd_nodejs_api> npm run openapi:lint

> tasks-api-cicd@1.0.0 openapi:lint
> redocly lint openapi.yaml

No configurations were provided -- using built in recommended configuration by default.

validating openapi.yaml...
[1] openapi.yaml:2:1 at #/info

Info object should contain `license` field.

1 | openapi: 3.0.3
2 | info:
3 | title: Tasks API CI/CD
4 | version: 1.0.0

Warning was generated by the info-license rule.

[2] openapi.yaml:8:10 at #/servers/0/url

Server `url` should not point to example.com or localhost.

6 | security: []
7 | servers:
8 | - url: http://localhost:3000
9 | paths:
10 | /health:

Warning was generated by the no-server-example.com rule.

[3] openapi.yaml:14:7 at #/paths/~1health/get/responses

Operation must have at least one `4XX` response.

12 | operationId: getHealth
13 | summary: Salud del proceso
14 | responses:
15 | '200': { description: OK }
16 | /ready:

Warning was generated by the operation-4xx-response rule.

[4] openapi.yaml:20:7 at #/paths/~1ready/get/responses

Operation must have at least one `4XX` response.

18 | operationId: getReady
19 | summary: Disponibilidad del repositorio de datos
20 | responses:
21 | '200': { description: OK }
22 | '503': { description: No disponible }

Warning was generated by the operation-4xx-response rule.

[5] openapi.yaml:27:7 at #/paths/~1version/get/responses

Operation must have at least one `4XX` response.

25 | operationId: getVersion
26 | summary: Versión desplegada
27 | responses:
28 | '200': { description: OK }
29 | /tasks:

Warning was generated by the operation-4xx-response rule.

[6] openapi.yaml:33:7 at #/paths/~1tasks/get/responses

Operation must have at least one `4XX` response.

31 | operationId: listTasks
32 | summary: Lista las tareas
33 | responses:
34 | '200': { description: Lista de tareas }
35 | post:

Warning was generated by the operation-4xx-response rule.

openapi.yaml: validated in 19ms

Woohoo! Your API description is valid. 🎉
You have 6 warnings.

PS C:\Users\A8Alumno11\Documents\ArqNube\ci\cicd_nodejs_api> npm run docs:build

> tasks-api-cicd@1.0.0 docs:build
> mkdirp dist/docs && redocly build-docs openapi.yaml -o dist/docs/index.html

    ╔═══════════════════════════════════════════════════════╗
    ║                                                       ║
    ║  A new version of Redocly CLI (2.86.0) is available.  ║
    ║  Update now: `npm i -g @redocly/cli@latest`.          ║
    ║  Changelog: [https://redocly.com]                     ║
    ║                                                       ║
    ╚═══════════════════════════════════════════════════════╝

Found undefined and using theme.openapi options
Prerendering docs

🎉 bundled successfully in: dist/docs/index.html (54 KiB) [⏱ 2ms].
```

## Parte 2. Activar GitHub Pages

- **Estado:** Completado.

## Parte 3. Crear workflow

- **Estado:** Completado.

## Parte 4. Publicar

- **Estado:** Completado.
- **URL publicada:** https://jmrs92.github.io/cicd_nodejs_api/api/

## Parte 5. Provocar un fallo

- **Estado:** Completado.

---

# Resolución Reto 6 · Docker y pruebas de extremo a extremo

## Parte 1. Leer el `Dockerfile`

- **Estado:** Completado.

## Parte 2. Probarlo en local

### 1. Exportar el SHA del commit actual para que la imagen lo conozca

```bash
A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ export GIT_SHA=$(git rev-parse HEAD)

A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ echo $GIT_SHA
492c25cb59462256c128ed410cf5a61b080361b6
```

### 2. Levantar el sistema

```bash
A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ docker compose up -d --build
[+] Building 11.9s (13/13) FINISHED
```

### 3. Comprobar que responde (`/health`)

```bash
A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ curl http://localhost:3000/health
{"status":"ok"}
```

### 4. Comprobar la versión (`/version`)

```bash
A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ curl http://localhost:3000/version
{"sha":"492c25cb59462256c128ed410cf5a61b080361b6"}
```

- **Resultado:** Sí, el hash devuelto coincide exactamente con el valor de `GIT_SHA`.

### 5. Ejecutar los tests E2E

```bash
A8Alumno11@CBA8Alumno11 MINGW64 ~/Documents/ArqNube/ci/cicd_nodejs_api (main)
$ npm run test:e2e

> tasks-api-cicd@1.0.0 test:e2e
> node --test test/e2e/*.test.js

✔ health y versión (43.8817ms)
✔ flujo de tareas (42.4728ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 149.4904
```

### 6. Limpiar (`docker compose down -v`)

- **Estado:** No ejecutado intencionalmente para conservar los volúmenes del laboratorio (el parámetro `-v` elimina los volúmenes asociados y solo debe usarse cuando se desea purgar por completo los datos de prueba).

---

## Parte 3. Automatizarlo en CI

**Estado** Completado.
---

# Resolución Reto 7 · Publicar una imagen Docker versionada y generar un SBOM

## Parte 1. Conceptos

- **Caché:** `cache: npm` en `actions/setup-node@v4`, guarda las dependencias para acelerar `npm ci`.
- **Artefacto:** `dist/sbom.cdx.json`, subido con `actions/upload-artifact@v4` para poder descargarlo desde Actions.
- **Imagen:** `ghcr.io/jmrs92/cicd_nodejs_api:SHA`, construida con el `Dockerfile` y subida a GHCR.
- **Release:** un tag como `v1.2.3` en GitHub alineado con `package.json`.

## Parte 2. Crear el workflow `publish.yml`

- Creado `.github/workflows/publish.yml` con los jobs `verify` y `publish` (`needs: verify`).

## Parte 3. Comprobar la publicación

- **Imagen:** `ghcr.io/jmrs92/cicd_nodejs_api`
- **Etiqueta (SHA):** `9a27e2f6e324ff4dd25a7e337a65c5e25664101d`
- **Digest:** `sha256:79dd19048f4128408b842f85fac53903e6d25d675b4ab82d1f0129191f604eb4`
- **Diferencia:** el SHA indica qué commit generó la imagen y el digest identifica exactamente su contenido.

## Parte 4. Generar el SBOM

- Añadido el job `sbom` en `.github/workflows/publish.yml` (`npm run sbom` + `actions/upload-artifact@v4` con `dist/sbom.cdx.json`).
- **Tres dependencias de `sbom.cdx.json`:**
  - `cyclonedx-npm` (`4.2.1`)
  - `c8` (`10.1.3`)
  - `eslint` (`8.57.1`)

---

# Resolución Reto 8 · Despliegue en la nube con Render

## Parte 1. Crear el servicio en Render

- Servicio `cicd_nodejs_api` en Render conectado a `main`, entorno **Docker**, plan **Free**, Health Check Path `/health` y sin base de datos.

## Parte 2. Desplegar solo si CI pasa

- `Auto-Deploy` puesto en `After CI Checks Pass`.
- Checks que aparecen en el commit en GitHub: `CI` (`quality`, `integration`, `e2e`), `Publicar imagen en GHCR` (`verify`, `publish`, `sbom`) y `Hola Actions`.

## Parte 3. Comprobar la publicación

- **URL:** `https://cicd-nodejs-api.onrender.com`
- **Pruebas:**
  ```powershell
  curl.exe -s https://cicd-nodejs-api.onrender.com/health
  # {"status":"ok"}

  curl.exe -s https://cicd-nodejs-api.onrender.com/version
  # {"sha":"local"}
  ```
- **Commit (`git rev-parse HEAD`):** `1dd5aae3d468c066e0eb732d27f5ecb303637c33`.
- **¿Coinciden?** No, devuelve `"local"` porque el `Dockerfile` tiene `ARG GIT_SHA=local` y Render no le pasa `--build-arg GIT_SHA` al construir.

## Parte 4. Comprobar que CI protege la publicación

- En la rama `reto-8-fallo-ci` metí un test roto (`assert.equal(1, 2)`). Al fallar `CI` en el PR, Render no desplegó nada.
- Al corregir el test y fusionar el PR #8 (`1894dc8`) en `main`, `CI` pasó en verde y Render lanzó el auto-deploy.

## Parte 5. Provoca un fallo y recupérate

- En la rama `reto-8-ensayo-cmd` (`b3d47b7`) cambié el `CMD` del `Dockerfile` a `src/servidor.js` en el servicio de ensayo `cicd-nodejs-api-ensayo`.
- **Error en los logs de Render:**
  ```text
  Error: Cannot find module '/app/src/servidor.js'
  code: 'MODULE_NOT_FOUND'
  ==> Exited with status 1
  ```
- `/health` no responde porque el contenedor se cae nada más arrancar.
- **Recuperación:** Rollback en Render sobre `cicd_nodejs_api` y comprobado que `https://cicd-nodejs-api.onrender.com/health` vuelve a responder `{"status":"ok"}`.

---

# Resolución Reto 9 · Seguridad y controles semanales

## Parte 1. Crear el workflow de auditoría

- Creado `.github/workflows/security.yml` (`Auditoria programada`) con `workflow_dispatch`, `schedule` los lunes a las `07:17` (`timezone: Europe/Madrid`), permisos `contents: read` y el job `audit` ejecutando `npm run audit:ci`.

## Parte 2. Ejecutarlo ahora

- Ejecutado manualmente desde Actions (`Auditoria programada #1`).
- `npm audit` compara las dependencias de producción (`--omit=dev`, `--audit-level=high`) contra la base de datos de avisos de npm.
- **Resultado:** `found 0 vulnerabilities`.

## Parte 3. Automatizar las actualizaciones con Dependabot

- Creado `.github/dependabot.yml` con comprobación semanal (`weekly`) para `npm` y `github-actions` en `/`.
- Comprobado en **Insights → Dependency graph → Dependabot** que aparecen ambos ecosistemas.

## Parte 4. Análisis de código y revisión de permisos

- Activado **Settings → Security → Code scanning → CodeQL → Default setup**.
- **Alerta detectada (`Missing rate limiting #1`, gravedad `High`, regla `js/missing-rate-limiting`):** en `src/app.js:45`, la ruta `GET /openapi.yaml` lee el fichero del disco con `res.sendFile(...)` sin límite de peticiones por segundo (_rate limiting_), lo que podría facilitar un ataque DoS.
