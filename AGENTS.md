# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | CRUD de ordenes sobre DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | arquitectura hexagonal con núcleo de aplicación, puertos de entrada y salida, adaptadores HTTP Express y adaptadores DynamoDB; composición de dependencias en la raíz de arranque |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @types/aws-lambda 8.10.165
- @types/supertest 7.2.1
- dotenv 18.0.10
- express 4.22.3
- tsx 4.23.15
- uuid 14.0.3
- vitest 5.1.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de la API**: Entorno de desarrollo configurado y API REST con rutas CRUD básicas.
- **Fase 2 — Implementación de la lógica de negocio**: Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y casos borde.
- **Fase 3 — Pruebas y optimización**: Suite de regresión ejecutable para las piezas de la API y un planificador de consultas que impida lecturas no acotadas y cursores ambiguos.
- **Fase 4 — Despliegue y monitoreo**: Sondas de liveness y readiness, endpoint de métricas y guía de despliegue con health checks, alarmas y rollback para los componentes de apoyo.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `app/src/application/orders/OrderIdGenerator.ts` — La pieza p2 (Diseño de identificadores canónicos y manejo de fallos de dependencias, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/orders/OrderService.ts` — La pieza p3 (Implementación de casos de uso, invariantes y concurrencia optimista, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/persistence/dynamo/DynamoOrderRepository.ts` — La pieza p4 (Persistencia DynamoDB, mapeo de ítems y traducción de errores del SDK, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/orders/OrderQueryPlanner.ts` — La pieza p5 (Optimización de consultas, paginación acotada y cursores opacos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/health/DynamoHealthProbe.ts` — La pieza p7 (Sondas de dependencias con timeouts y degradación controlada, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/identity/CryptoRandomUuidSource.ts` — absorbida: fuga de la pieza p2
- [ ] `app/src/infrastructure/persistence/memory/InMemoryOrderRepository.ts` — absorbida: fuga de la pieza p3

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (76)

- `app/package.json`
- `app/tsconfig.json`
- `app/src/domain/models/OrderItem.ts`
- `app/src/domain/models/Order.ts`
- `app/src/domain/models/OrderItemInput.ts`
- `app/src/domain/models/OrderInput.ts`
- `app/src/domain/models/OrderUpdateInput.ts`
- `app/src/domain/models/OrderQuery.ts`
- `app/src/application/orders/OrderIdGenerator.ts`
- `app/src/application/orders/OrderService.ts`
- `app/src/infrastructure/persistence/dynamo/DynamoOrderRepository.ts`
- `app/src/application/orders/OrderQueryPlanner.ts`
- `app/src/infrastructure/health/DynamoHealthProbe.ts`
- `app/src/acceptance/f1.test.ts`
- `app/src/acceptance/f2.test.ts`
- `app/src/acceptance/f3.test.ts`
- `app/src/acceptance/f4.test.ts`
- `app/src/domain/models/OrderPage.ts`
- `app/src/domain/models/OrderQueryPlan.ts`
- `app/src/domain/models/OrderId.ts`
- `app/src/domain/models/HealthStatus.ts`
- `app/src/domain/models/MetricsSnapshot.ts`
- `app/src/domain/errors/OrderValidationError.ts`
- `app/src/domain/errors/OrderNotFoundError.ts`
- `app/src/domain/errors/OrderConflictError.ts`
- `app/src/domain/errors/OrderRepositoryUnavailableError.ts`
- `app/src/domain/errors/OrderIdGenerationError.ts`
- `app/src/domain/errors/InvalidPaginationError.ts`
- `app/src/domain/errors/InvalidOrderCursorError.ts`
- `app/src/domain/errors/CursorFilterMismatchError.ts`
- `app/src/application/ports/OrderUseCase.ts`
- `app/src/application/ports/OrderRepository.ts`
- `app/src/application/ports/IdGenerator.ts`
- `app/src/application/ports/RandomUuidSource.ts`
- `app/src/application/ports/Clock.ts`
- `app/src/application/ports/CursorCodec.ts`
- `app/src/application/ports/ReadinessProbe.ts`
- `app/src/application/ports/MetricsReader.ts`
- `app/src/interfaces/http/OrderController.ts`
- `app/src/interfaces/http/HealthController.ts`
- `app/src/infrastructure/aws/AwsClients.ts`
- `app/src/infrastructure/identity/CryptoRandomUuidSource.ts`
- `app/src/infrastructure/time/SystemClock.ts`
- `app/src/infrastructure/persistence/dynamo/Base64OrderCursorCodec.ts`
- `app/src/infrastructure/persistence/memory/InMemoryOrderRepository.ts`
- `app/src/infrastructure/observability/ProcessMetricsReader.ts`
- `app/src/config/env.ts`
- `app/src/config/container.ts`
- `app/src/interfaces/http/errorHandler.ts`
- `app/src/app.ts`
- `app/src/main.ts`
- `app/src/domain/errors/ValidationError.ts`
- `app/src/domain/errors/DomainError.ts`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/variables.tf`
- `infra/modules/dynamodb/variables.tf`
- `infra/modules/dynamodb/main.tf`
- `infra/modules/dynamodb/outputs.tf`
- `infra/modules/service/variables.tf`
- `infra/modules/service/main.tf`
- `infra/modules/service/outputs.tf`
- `infra/modules/observability/variables.tf`
- `infra/modules/observability/main.tf`
- `infra/modules/observability/outputs.tf`
- `infra/environments/local/main.tf`
- `infra/environments/local/variables.tf`
- `infra/environments/local/outputs.tf`
- `infra/environments/local/terraform.tfvars.example`
- `infra/README.md`
- `infra/environments/dev/terraform.tfvars`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `app` (presente)
- `app/src` (presente)
- `app/src/domain` (presente)
- `app/src/domain/models` (presente)
- `app/src/domain/errors` (presente)
- `app/src/application` (presente)
- `app/src/application/orders` (presente)
- `app/src/application/ports` (presente)
- `app/src/infrastructure` (presente)
- `app/src/infrastructure/aws` (presente)
- `app/src/infrastructure/identity` (presente)
- `app/src/infrastructure/time` (presente)
- `app/src/infrastructure/persistence` (presente)
- `app/src/infrastructure/persistence/dynamo` (presente)
- `app/src/infrastructure/persistence/memory` (presente)
- `app/src/infrastructure/health` (presente)
- `app/src/infrastructure/observability` (presente)
- `app/src/interfaces` (presente)
- `app/src/interfaces/http` (presente)
- `app/src/config` (presente)
- `app/src/tests` (ausente)
- `infra` (presente)
- `infra/modules` (presente)
- `infra/modules/dynamodb` (presente)
- `infra/modules/service` (presente)
- `infra/modules/observability` (presente)
- `infra/environments` (presente)
- `infra/environments/local` (presente)

## Verificacion

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **arquitectura hexagonal con núcleo de aplicación, puertos de entrada y salida, adaptadores HTTP Express y adaptadores DynamoDB; composición de dependencias en la raíz de arranque**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB expuesto por una API REST
- Mision: Persistir y consultar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
