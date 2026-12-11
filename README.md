# Implementación de operaciones CRUD de ordenes en DynamoDB

El sistema debe permitir la creación, lectura, actualización y eliminación de ordenes en una tabla DynamoDB, expuestas a través de una API REST. La tabla DynamoDB contendrá información sobre las ordenes, incluyendo ID, fecha de creación, estado y detalles del producto. El sistema debe manejar correctamente los errores y casos borde del dominio, como ordenes duplicadas o inexistentes.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de ordenes sobre DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de la API

**Objetivo:** Configurar el entorno de desarrollo y crear la estructura básica de la API REST.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el entorno de desarrollo utilizando Terraform para desplegar la infraestructura necesaria.
- Crea la estructura básica de la API REST utilizando Express, incluyendo las rutas para las operaciones CRUD.

**Entregable:** Entorno de desarrollo configurado y API REST con rutas CRUD básicas.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para gestionar la infraestructura como código.
- Familiarízate con las rutas y métodos HTTP para las operaciones CRUD.

</details>

### Fase 2: Implementación de la lógica de negocio

**Objetivo:** Implementar la lógica de negocio para las operaciones CRUD, incluyendo la interacción con DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la lógica de negocio para las operaciones CRUD, utilizando DynamoDB para almacenar y recuperar los datos de las ordenes.
- Maneja los errores y casos borde del dominio, como ordenes duplicadas o inexistentes.

**Entregable:** Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y casos borde.

<details>
<summary>Pistas de conocimiento</summary>

- Familiarízate con las operaciones de DynamoDB para crear, leer, actualizar y eliminar elementos.
- Considera cómo manejar los errores y casos borde del dominio de manera efectiva.

</details>

### Fase 3: Pruebas y optimización

**Objetivo:** Realizar pruebas unitarias y de integración para asegurar la calidad del código y optimizar el rendimiento.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa OrderQueryPlanner como pieza de optimización y conéctalo al flujo de listado sin cambiar el contrato HTTP del CRUD.
- Automatiza los acceptanceCases de f1, f2 y f3; las pruebas no se declaran como piezas ni se les asignan símbolos exclusivos.
- Ejecuta las pruebas unitarias con dobles de OrderUseCase, OrderRepository y del cliente DynamoDB, y las pruebas de integración del repositorio con el DynamoDB local del componente de apoyo.
- Compara una lectura sin límite con una lectura paginada y registra latencia e ítems evaluados; el listado definitivo no puede utilizar Scan.
- No declares piezas en infra ni en infra-local: esos componentes solo aportan soporte para la ejecución y verificación.

**Entregable:** Suite de regresión ejecutable para las piezas de la API y un planificador de consultas que impida lecturas no acotadas y cursores ambiguos.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza herramientas de testing para escribir pruebas efectivas y eficientes.
- Considera cómo optimizar el rendimiento de tu API, incluyendo la interacción con DynamoDB.

</details>

### Fase 4: Despliegue y monitoreo

**Objetivo:** Desplegar la API en un entorno de producción y configurar el monitoreo para asegurar la disponibilidad y rendimiento.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Implementa HealthController y DynamoHealthProbe en app; liveness no debe depender de AWS y readiness debe reflejar el estado real de la tabla.
- Usa infra e infra-local únicamente como soporte para empaquetado, despliegue y ejecución local; no declares recursos Terraform como piezas.
- Documenta en el entregable la ruta de health check, los umbrales de alarma, la acción de rollback y los permisos mínimos para describir la tabla.
- Verifica los acceptanceCases con dobles del cliente DynamoDB y temporizadores controlados, sin exigir credenciales ni una cuenta productiva.
- Las métricas no deben incluir identificadores de clientes, contenido de órdenes ni secretos de configuración.

**Entregable:** Sondas de liveness y readiness, endpoint de métricas y guía de despliegue con health checks, alarmas y rollback para los componentes de apoyo.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para desplegar tu API en un entorno de producción.
- Familiarízate con las herramientas de monitoreo para asegurar la disponibilidad y rendimiento de tu API.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una operación CRUD y cómo se implementa en una API REST?
- **paraQueSirve**: ¿Para qué sirve la interacción con DynamoDB en una API REST?
- **comoSeUsa**: ¿Cómo se utiliza DynamoDB para almacenar y recuperar datos en una API REST?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD en una API REST y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica el despliegue y monitoreo de una API REST en un entorno de producción?

## Criterios de Evaluacion

- Configuración inicial y creación de la API REST.
- Implementación de la lógica de negocio para las operaciones CRUD.
- Manejo de errores y casos borde del dominio.
- Realización de pruebas unitarias y de integración.
- Optimización del rendimiento de la API.
- Despliegue de la API en un entorno de producción.
- Configuración del monitoreo para asegurar la disponibilidad y rendimiento.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la API | Diseño de adaptadores HTTP Express y traducción segura de errores | — | La API expone POST /orders, GET /orders, GET /orders/{orderId}, PUT /orders/{orderId} y DELETE /orders/{orderId}, delegando cada operación en el puerto OrderUseCase.; Las peticiones con JSON, parámetros o cuerpos inválidos reciben una respuesta 400 sin invocar el caso de uso.; Los errores de aplicación se traducen a respuestas HTTP sin exponer stack traces, nombres de tablas ni detalles de AWS.; La generación de identificadores produce valores únicos con formato canónico y rechaza entradas inválidas o fallos de la fuente aleatoria. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la API | Diseño de identificadores canónicos y manejo de fallos de dependencias | `app/src/application/orders/OrderIdGenerator.ts:OrderIdGenerator` | La API expone POST /orders, GET /orders, GET /orders/{orderId}, PUT /orders/{orderId} y DELETE /orders/{orderId}, delegando cada operación en el puerto OrderUseCase.; Las peticiones con JSON, parámetros o cuerpos inválidos reciben una respuesta 400 sin invocar el caso de uso.; Los errores de aplicación se traducen a respuestas HTTP sin exponer stack traces, nombres de tablas ni detalles de AWS.; La generación de identificadores produce valores únicos con formato canónico y rechaza entradas inválidas o fallos de la fuente aleatoria. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de la lógica de negocio | Implementación de casos de uso, invariantes y concurrencia optimista | `app/src/application/orders/OrderService.ts:OrderService` | OrderService implementa create, list, get, update y delete usando exclusivamente puertos de repositorio, identidad y reloj.; La creación calcula importes en centavos y asigna identificador, estado inicial, versión y timestamps sin intervención del adaptador HTTP.; Las actualizaciones aplican transiciones de estado y concurrencia optimista, distinguiendo órdenes inexistentes de versiones en conflicto.; DynamoOrderRepository persiste y consulta mediante operaciones DynamoDB con condiciones de escritura, paginación basada en Query y traducción de errores del SDK.; Ninguna regla de transición de estado o cálculo de importes se duplica en el controlador o en el adaptador DynamoDB. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la lógica de negocio | Persistencia DynamoDB, mapeo de ítems y traducción de errores del SDK | `app/src/infrastructure/persistence/dynamo/DynamoOrderRepository.ts:DynamoOrderRepository` | OrderService implementa create, list, get, update y delete usando exclusivamente puertos de repositorio, identidad y reloj.; La creación calcula importes en centavos y asigna identificador, estado inicial, versión y timestamps sin intervención del adaptador HTTP.; Las actualizaciones aplican transiciones de estado y concurrencia optimista, distinguiendo órdenes inexistentes de versiones en conflicto.; DynamoOrderRepository persiste y consulta mediante operaciones DynamoDB con condiciones de escritura, paginación basada en Query y traducción de errores del SDK.; Ninguna regla de transición de estado o cálculo de importes se duplica en el controlador o en el adaptador DynamoDB. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas y optimización | Optimización de consultas, paginación acotada y cursores opacos | `app/src/application/orders/OrderQueryPlanner.ts:OrderQueryPlanner` | La suite automatizada cubre los casos felices, de validación, de ausencia, de conflicto y de fallo de dependencias definidos para las piezas.; Todo listado recibe un límite efectivo entre 1 y 100 y se ejecuta como Query, nunca como Scan.; Los cursores válidos permiten reanudar la lectura y los cursores malformados, manipulados o pertenecientes a otro filtro se rechazan.; El entregable incluye una comparación antes/después de la optimización y evidencia de que las pruebas de integración no requieren credenciales AWS reales. | `app/src/acceptance/f3.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f4 — Despliegue y monitoreo | Exposición de health checks y métricas operativas con Express | — | GET /health/live responde 200 sin invocar DynamoDB, incluso cuando la dependencia no está disponible.; GET /health/ready responde 200 únicamente cuando la tabla está activa y 503 en los demás casos, sin filtrar nombres internos, ARN ni credenciales.; La sonda utiliza DescribeTable con un tiempo máximo acotado y distingue tabla activa, tabla no activa, tabla inexistente, throttling y timeout.; El endpoint de métricas expone contadores y latencias operativas sin datos personales de las órdenes.; La guía de despliegue identifica el health check, las alarmas, el rollback y la validación posterior al despliegue. | `app/src/acceptance/f4.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Despliegue y monitoreo | Sondas de dependencias con timeouts y degradación controlada | `app/src/infrastructure/health/DynamoHealthProbe.ts:DynamoHealthProbe` | GET /health/live responde 200 sin invocar DynamoDB, incluso cuando la dependencia no está disponible.; GET /health/ready responde 200 únicamente cuando la tabla está activa y 503 en los demás casos, sin filtrar nombres internos, ARN ni credenciales.; La sonda utiliza DescribeTable con un tiempo máximo acotado y distingue tabla activa, tabla no activa, tabla inexistente, throttling y timeout.; El endpoint de métricas expone contadores y latencias operativas sin datos personales de las órdenes.; La guía de despliegue identifica el health check, las alarmas, el rollback y la validación posterior al despliegue. | `app/src/acceptance/f4.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | `app/` | practice, chapter | server | Node | Express, DynamoDB |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate` — componente `infra` (support).
3. `cd app && npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{id}`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`
  - `GET /health/live`
  - `GET /health/ready`
  - `GET /metrics`

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
