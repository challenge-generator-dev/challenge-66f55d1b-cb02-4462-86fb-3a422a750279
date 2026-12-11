# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `app/src/application/orders/OrderIdGenerator.ts` — La pieza p2 (Diseño de identificadores canónicos y manejo de fallos de dependencias, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/orders/OrderService.ts` — La pieza p3 (Implementación de casos de uso, invariantes y concurrencia optimista, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/persistence/dynamo/DynamoOrderRepository.ts` — La pieza p4 (Persistencia DynamoDB, mapeo de ítems y traducción de errores del SDK, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/orders/OrderQueryPlanner.ts` — La pieza p5 (Optimización de consultas, paginación acotada y cursores opacos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/health/DynamoHealthProbe.ts` — La pieza p7 (Sondas de dependencias con timeouts y degradación controlada, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/identity/CryptoRandomUuidSource.ts` — absorbida: fuga de la pieza p2
- `app/src/infrastructure/persistence/memory/InMemoryOrderRepository.ts` — absorbida: fuga de la pieza p3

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

## Como saber que terminaste

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/dynamodb init -backend=false && terraform -chdir=modules/observability init -backend=false && terraform -chdir=modules/service init -backend=false && terraform validate && terraform -chdir=environments/local validate && terraform -chdir=modules/dynamodb validate && terraform -chdir=modules/observability validate && terraform -chdir=modules/service validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB expuesto por una API REST

### Misión / candidato
Persistir y consultar ordenes

### Reto
- Tema: CRUD de ordenes sobre DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de la API — objetivo: Configurar el entorno de desarrollo y crear la estructura básica de la API REST. — entregable (NO resolver): Entorno de desarrollo configurado y API REST con rutas CRUD básicas.
- Fase 2: Implementación de la lógica de negocio — objetivo: Implementar la lógica de negocio para las operaciones CRUD, incluyendo la interacción con DynamoDB. — entregable (NO resolver): Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y casos borde.
- Fase 3: Pruebas y optimización — objetivo: Realizar pruebas unitarias y de integración para asegurar la calidad del código y optimizar el rendimiento. — entregable (NO resolver): Suite de regresión ejecutable para las piezas de la API y un planificador de consultas que impida lecturas no acotadas y cursores ambiguos.
- Fase 4: Despliegue y monitoreo — objetivo: Desplegar la API en un entorno de producción y configurar el monitoreo para asegurar la disponibilidad y rendimiento. — entregable (NO resolver): Sondas de liveness y readiness, endpoint de métricas y guía de despliegue con health checks, alarmas y rollback para los componentes de apoyo.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: app/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "vitest run"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@types/aws-lambda": "8.10.165",
    "@types/supertest": "7.2.1",
    "dotenv": "18.0.10",
    "express": "4.22.3",
    "tsx": "4.23.15",
    "uuid": "14.0.3",
    "vitest": "5.1.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: app/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: app/src/domain/models/OrderItem.ts ===
import { validate as isUUID } from 'uuid';
import { ValidationError } from '../errors/ValidationError';

export class OrderItem {
  readonly productId: string;
  readonly productName: string;
  readonly quantity: number;
  readonly unitPriceCents: number;

  constructor(productId: string, productName: string, quantity: number, unitPriceCents: number) {
    if (!isUUID(productId)) {
      throw new ValidationError('Invalid productId');
    }
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new ValidationError('Invalid productName');
    }
    if (typeof quantity !== 'number' || quantity <= 0) {
      throw new ValidationError('Invalid quantity');
    }
    if (typeof unitPriceCents !== 'number' || unitPriceCents < 0) {
      throw new ValidationError('Invalid unitPriceCents');
    }

    this.productId = productId;
    this.productName = productName;
    this.quantity = quantity;
    this.unitPriceCents = unitPriceCents;
  }

  get totalPriceCents(): number {
    return this.quantity * this.unitPriceCents;
  }
}

// === ARCHIVO: app/src/domain/models/Order.ts ===
import { validate as isUUID } from 'uuid';
import { OrderItem } from './OrderItem';
import { ValidationError } from '../errors/ValidationError';

export class Order {
  readonly id: string;
  readonly items: OrderItem[];
  readonly status: string;
  readonly totalCents: number;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;

  constructor(id: string, items: OrderItem[], status: string, totalCents: number, version: number, createdAt: string, updatedAt: string) {
    if (!isUUID(id)) {
      throw new ValidationError('Invalid orderId');
    }
    if (!Array.isArray(items) || items.some(item => !(item instanceof OrderItem))) {
      throw new ValidationError('Invalid items');
    }
    if (typeof status !== 'string' || status.trim() === '') {
      throw new ValidationError('Invalid status');
    }
    if (typeof totalCents !== 'number' || totalCents < 0) {
      throw new ValidationError('Invalid totalCents');
    }
    if (typeof version !== 'number' || version <= 0) {
      throw new ValidationError('Invalid version');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(createdAt)) {
      throw new ValidationError('Invalid createdAt');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(updatedAt)) {
      throw new ValidationError('Invalid updatedAt');
    }

    this.id = id;
    this.items = items;
    this.status = status;
    this.totalCents = totalCents;
    this.version = version;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  updateStatus(newStatus: string): Order {
    if (typeof newStatus !== 'string' || newStatus.trim() === '') {
      throw new ValidationError('Invalid newStatus');
    }
    return new Order(this.id, this.items, newStatus, this.totalCents, this.version + 1, this.createdAt, new Date().toISOString());
  }
}

// === ARCHIVO: app/src/domain/models/OrderItemInput.ts ===
import { validate as isUUID } from 'uuid';
import { ValidationError } from '../errors/ValidationError';

export class OrderItemInput {
  readonly productId: string;
  readonly productName: string;
  readonly quantity: number;
  readonly unitPriceCents: number;

  constructor(productId: string, productName: string, quantity: number, unitPriceCents: number) {
    if (!isUUID(productId)) {
      throw new ValidationError('Invalid productId');
    }
    if (typeof productName!== 'string' || productName.trim() === '') {
      throw new ValidationError('Invalid productName');
    }
    if (typeof quantity!== 'number' || quantity <= 0) {
      throw new ValidationError('Invalid quantity');
    }
    if (typeof unitPriceCents!== 'number' || unitPriceCents < 0) {
      throw new ValidationError('Invalid unitPriceCents');
    }

    this.productId = productId;
    this.productName = productName;
    this.quantity = quantity;
    this.unitPriceCents = unitPriceCents;
  }
}

// === ARCHIVO: app/src/domain/models/OrderInput.ts ===
import { OrderItemInput } from "./OrderItemInput";
import { ValidationError } from "../errors/ValidationError";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Datos de entrada para crear una orden. Valida el identificador opcional
 * y la lista de ítems antes de que el caso de uso intente persistir nada.
 */
export class OrderInput {
    readonly orderId?: string;
    readonly items: OrderItemInput[];

    constructor(orderId: string | undefined, items: OrderItemInput[]) {
        if (orderId !== undefined && !UUID_PATTERN.test(orderId)) {
            throw new ValidationError("Invalid orderId");
        }
        if (!Array.isArray(items) || items.length === 0) {
            throw new ValidationError("Invalid items");
        }
        if (items.some((item) => !(item instanceof OrderItemInput))) {
            throw new ValidationError("Invalid items");
        }

        this.orderId = orderId;
        this.items = items;
    }
}

// === ARCHIVO: app/src/domain/models/OrderUpdateInput.ts ===
import { OrderItemInput } from './OrderItemInput';
import { ValidationError } from '../errors/ValidationError';

// Entrada de actualización de una orden. La versión esperada viaja en `version`
// para que la capa de persistencia pueda detectar escrituras concurrentes.
export class OrderUpdateInput {
  readonly items: OrderItemInput[];
  readonly status?: string;
  readonly version: number;

  constructor(items: OrderItemInput[], status: string | undefined, version: number) {
    if (!Array.isArray(items) || items.some(item => !(item instanceof OrderItemInput))) {
      throw new ValidationError('Invalid items');
    }
    if (status !== undefined && (typeof status !== 'string' || status.trim() === '')) {
      throw new ValidationError('Invalid status');
    }
    if (typeof version !== 'number' || !Number.isInteger(version) || version <= 0) {
      throw new ValidationError('Invalid version');
    }

    this.items = items;
    this.status = status;
    this.version = version;
  }

  hasStatusChange(): boolean {
    return this.status !== undefined;
  }
}

// === ARCHIVO: app/src/domain/models/OrderQuery.ts ===
import { ValidationError } from '../errors/ValidationError';

export class OrderQuery {
  readonly limit?: number;
  readonly cursor?: string;
  readonly status?: string;

  constructor(limit?: number, cursor?: string, status?: string) {
    if (limit!== undefined && (typeof limit!== 'number' || limit <= 0)) {
      throw new ValidationError('Invalid limit');
    }
    if (cursor!== undefined && (typeof cursor!== 'string' || cursor.trim() === '')) {
      throw new ValidationError('Invalid cursor');
    }
    if (status!== undefined && (typeof status!== 'string' || status.trim() === '')) {
      throw new ValidationError('Invalid status');
    }

    this.limit = limit;
    this.cursor = cursor;
    this.status = status;
  }
}

// === ARCHIVO: app/src/application/orders/OrderIdGenerator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RandomUuidSource } from '../ports/RandomUuidSource';
import { OrderId } from '../../domain/models/OrderId';
import { OrderIdGenerationError } from '../../domain/errors/OrderIdGenerationError';
import { validate as isUUID } from 'uuid';

export class OrderIdGenerator {
    private readonly uuidSource: RandomUuidSource;

    constructor(uuidSource: RandomUuidSource) {
        this.uuidSource = uuidSource;
    }

    generate(): OrderId {
      throw new Error('TODO(reto): generate');
    }

    isValid(value: string): boolean {
      throw new Error('TODO(reto): isValid');
    }
}

// === ARCHIVO: app/src/application/orders/OrderService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderUseCase } from '../ports/OrderUseCase';
import { OrderRepository } from '../ports/OrderRepository';
import { IdGenerator } from '../ports/IdGenerator';
import { Clock } from '../ports/Clock';
import { Order } from '../../domain/models/Order';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderItem } from '../../domain/models/OrderItem';

export class OrderService implements OrderUseCase {
    private readonly orderRepository: OrderRepository;
    private readonly idGenerator: IdGenerator;
    private readonly clock: Clock;

    constructor(orderRepository: OrderRepository, idGenerator: IdGenerator, clock: Clock) {
        this.orderRepository = orderRepository;
        this.idGenerator = idGenerator;
        this.clock = clock;
    }

    async create(input: OrderInput): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    async list(query: OrderQuery): Promise<OrderPage> {
      throw new Error('TODO(reto): list');
    }

    async getById(orderId: string): Promise<Order> {
      throw new Error('TODO(reto): getById');
    }

    async update(orderId: string, input: OrderUpdateInput, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    async remove(orderId: string, expectedVersion: number): Promise<void> {
      throw new Error('TODO(reto): remove');
    }

    private isValidStatusTransition(currentStatus: string, newStatus: string): boolean {
      throw new Error('TODO(reto): isValidStatusTransition');
    }
}

// === ARCHIVO: app/src/infrastructure/persistence/dynamo/DynamoOrderRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBDocumentClient, PutCommand, GetCommand, QueryCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { OrderRepository } from '../../../application/ports/OrderRepository';
import { Order } from '../../../domain/models/Order';
import { OrderQuery } from '../../../domain/models/OrderQuery';
import { OrderPage } from '../../../domain/models/OrderPage';
import { OrderConflictError } from '../../../domain/errors/OrderConflictError';
import { OrderRepositoryUnavailableError } from '../../../domain/errors/OrderRepositoryUnavailableError';
import { OrderItem } from '../../../domain/models/OrderItem';

export class DynamoOrderRepository implements OrderRepository {
    private readonly documentClient: DynamoDBDocumentClient;
    private readonly tableName: string;

    constructor(documentClient: DynamoDBDocumentClient, tableName: string) {
        this.documentClient = documentClient;
        this.tableName = tableName;
    }

    async create(order: Order): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    async findById(orderId: string): Promise<Order | null> {
      throw new Error('TODO(reto): findById');
    }

    async list(query: OrderQuery): Promise<OrderPage> {
      throw new Error('TODO(reto): list');
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    async delete(orderId: string, expectedVersion: number): Promise<void> {
      throw new Error('TODO(reto): delete');
    }

    private mapItemToOrder(item: any): Order {
      throw new Error('TODO(reto): mapItemToOrder');
    }
}

// === ARCHIVO: app/src/application/orders/OrderQueryPlanner.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CursorCodec } from '../ports/CursorCodec';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderQueryPlan } from '../../domain/models/OrderQueryPlan';
import { InvalidPaginationError } from '../../domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../domain/errors/CursorFilterMismatchError';

interface OrderQueryPlannerOptions {
    readonly defaultLimit: number;
    readonly maxLimit: number;
}

interface CursorPayload {
    readonly exclusiveStartKey: Record<string, any>;
    readonly filterHash: string;
}

export class OrderQueryPlanner {
    private readonly cursorCodec: CursorCodec;
    private readonly options: OrderQueryPlannerOptions;

    constructor(cursorCodec: CursorCodec, options: OrderQueryPlannerOptions) {
        this.cursorCodec = cursorCodec;
        this.options = options;
    }

    planList(query: OrderQuery): OrderQueryPlan {
      throw new Error('TODO(reto): planList');
    }

    private normalizeLimit(limit?: number): number {
      throw new Error('TODO(reto): normalizeLimit');
    }

    private decodeAndValidateCursor(cursor?: string, statusFilter?: string): CursorPayload | undefined {
      throw new Error('TODO(reto): decodeAndValidateCursor');
    }

    private computeFilterHash(statusFilter?: string): string {
      throw new Error('TODO(reto): computeFilterHash');
    }
}

// === ARCHIVO: app/src/infrastructure/health/DynamoHealthProbe.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient } from '../aws/AwsClients';
import { ReadinessProbe } from '../../application/ports/ReadinessProbe';
import { HealthStatus } from '../../domain/models/HealthStatus';

export class DynamoHealthProbe implements ReadinessProbe {
    private readonly dynamoDbClient: DynamoDBClient;
    private readonly tableName: string;
    private readonly timeoutMs: number;

    constructor(dynamoDbClient: DynamoDBClient, tableName: string, timeoutMs: number) {
        this.dynamoDbClient = dynamoDbClient;
        this.tableName = tableName;
        this.timeoutMs = timeoutMs;
    }

    async check(): Promise<HealthStatus> {
      throw new Error('TODO(reto): check');
    }
}

// === ARCHIVO: app/src/acceptance/f1.test.ts ===
import { describe, it, expect, vi } from 'vitest';
import { OrderIdGenerator } from '../application/orders/OrderIdGenerator';
import { RandomUuidSource } from '../application/ports/RandomUuidSource';
import { OrderIdGenerationError } from '../domain/errors/OrderIdGenerationError';

class DeterministicUuidSource implements RandomUuidSource {
    private uuids: string[];
    private index: number;

    constructor(uuids: string[]) {
        this.uuids = uuids;
        this.index = 0;
    }

    generate(): string {
        if (this.index >= this.uuids.length) {
            throw new Error('No more UUIDs available');
        }
        return this.uuids[this.index++];
    }
}

class FailingUuidSource implements RandomUuidSource {
    generate(): string {
        throw new Error('UUID source failed');
    }
}

describe('OrderIdGenerator', () => {
    describe('generate-canonical-id', () => {
        it('should generate an ID with ord_ prefix and valid UUID', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            const result = generator.generate();
            expect(result.value).toBe('ord_550e8400-e29b-41d4-a716-446655440000');
            expect(generator.isValid(result.value)).toBe(true);
        });
    });

    describe('generated-ids-are-unique', () => {
        it('should generate different IDs for consecutive calls', () => {
            const uuidSource = new DeterministicUuidSource([
                '550e8400-e29b-41d4-a716-446655440000',
                '550e8400-e29b-41d4-a716-446655440001'
            ]);
            const generator = new OrderIdGenerator(uuidSource);
            const id1 = generator.generate();
            const id2 = generator.generate();
            expect(id1.value).not.toBe(id2.value);
            expect(generator.isValid(id1.value)).toBe(true);
            expect(generator.isValid(id2.value)).toBe(true);
        });
    });

    describe('invalid-identifiers-rejected', () => {
        it('should reject empty values', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('')).toBe(false);
        });

        it('should reject values without ord_ prefix', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('550e8400-e29b-41d4-a716-446655440000')).toBe(false);
        });

        it('should reject values with invalid UUID', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('ord_invalid-uuid')).toBe(false);
        });
    });

    describe('uuid-source-failure-is-explicit', () => {
        it('should propagate OrderIdGenerationError when UUID source fails', () => {
            const uuidSource = new FailingUuidSource();
            const generator = new OrderIdGenerator(uuidSource);
            expect(() => generator.generate()).toThrow(OrderIdGenerationError);
        });
    });
});

// === ARCHIVO: app/src/acceptance/f2.test.ts ===
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OrderService } from '../application/orders/OrderService';
import { OrderRepository } from '../application/ports/OrderRepository';
import { IdGenerator } from '../application/ports/IdGenerator';
import { Clock } from '../application/ports/Clock';
import { Order } from '../domain/models/Order';
import { OrderInput } from '../domain/models/OrderInput';
import { OrderUpdateInput } from '../domain/models/OrderUpdateInput';
import { OrderQuery } from '../domain/models/OrderQuery';
import { OrderPage } from '../domain/models/OrderPage';
import { OrderValidationError } from '../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../domain/errors/OrderConflictError';
import { OrderItem } from '../domain/models/OrderItem';

class InMemoryOrderRepository implements OrderRepository {
    private orders: Order[] = [];

    async create(order: Order): Promise<Order> {
        if (this.orders.some(o => o.id === order.id)) {
            throw new OrderConflictError(`Order ${order.id} already exists`);
        }
        this.orders.push(order);
        return order;
    }

    async findById(orderId: string): Promise<Order | null> {
        return this.orders.find(o => o.id === orderId) || null;
    }

    async list(query: OrderQuery): Promise<OrderPage> {
        const filteredOrders = this.orders
            .filter(o => !query.status || o.status === query.status)
            .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

        const startIndex = query.cursor ? parseInt(query.cursor, 10) : 0;
        const endIndex = startIndex + (query.limit || 10);
        const orders = filteredOrders.slice(startIndex, endIndex);
        const nextCursor = endIndex < filteredOrders.length ? endIndex.toString() : undefined;

        return new OrderPage(orders, nextCursor, query.limit || 10);
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
        const existingOrder = this.orders.find(o => o.id === order.id);
        if (!existingOrder) {
            throw new OrderNotFoundError(`Order ${order.id} not found`);
        }
        if (existingOrder.version !== expectedVersion) {
            throw new OrderConflictError(`Order ${order.id} version mismatch`);
        }
        const updatedOrder = new Order(
            order.id,
            order.items,
            order.status,
            order.totalCents,
            order.version,
            order.createdAt,
            order.updatedAt
        );
        this.orders = this.orders.map(o => o.id === order.id ? updatedOrder : o);
        return updatedOrder;
    }

    async delete(orderId: string, expectedVersion: number): Promise<void> {
        const existingOrder = this.orders.find(o => o.id === orderId);
        if (!existingOrder) {
            throw new OrderNotFoundError(`Order ${orderId} not found`);
        }
        if (existingOrder.version !== expectedVersion) {
            throw new OrderConflictError(`Order ${orderId} version mismatch`);
        }
        this.orders = this.orders.filter(o => o.id !== orderId);
    }
}

class DeterministicIdGenerator implements IdGenerator {
    private id: string;

    constructor(id: string) {
        this.id = id;
    }

    generate(): { value: string } {
        return { value: this.id };
    }
}

class FixedClock implements Clock {
    private now: string;

    constructor(now: string) {
        this.now = now;
    }

    now(): string {
        return this.now;
    }
}

describe('OrderService', () => {
    let orderRepository: InMemoryOrderRepository;
    let idGenerator: DeterministicIdGenerator;
    let clock: FixedClock;
    let orderService: OrderService;

    beforeEach(() => {
        orderRepository = new InMemoryOrderRepository();
        idGenerator = new DeterministicIdGenerator('ord_123');
        clock = new FixedClock('2023-01-01T00:00:00.000Z');
        orderService = new OrderService(orderRepository, idGenerator, clock);
    });

    describe('create-calculates-total-and-persists', () => {
        it('should create an order with calculated total and persist it', async () => {
            const input = new OrderInput(undefined, [
                new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500),
                new OrderItemInput('550e8400-e29b-41d4-a716-446655440001', 'Product 2', 1, 500)
            ]);

            const result = await orderService.create(input);
            expect(result.totalCents).toBe(3500);
            expect(result.status).toBe('PENDING');
            expect(result.version).toBe(1);
            expect(result.id).toBe('ord_123');
            expect(result.createdAt).toBe('2023-01-01T00:00:00.000Z');
            expect(result.updatedAt).toBe('2023-01-01T00:00:00.000Z');

            const persistedOrder = await orderRepository.findById('ord_123');
            expect(persistedOrder).toEqual(result);
        });
    });

    describe('get-existing-returns-order', () => {
        it('should return the existing order', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const result = await orderService.getById('ord_123');
            expect(result).toEqual(order);
        });
    });

    describe('list-returns-page-and-forwards-cursor', () => {
        it('should return a page of orders and forward the cursor', async () => {
            const order1 = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            const order2 = new Order(
                'ord_456',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440001', 'Product 2', 1, 500)],
                'PENDING',
                500,
                1,
                '2023-01-02T00:00:00.000Z',
                '2023-01-02T00:00:00.000Z'
            );
            await orderRepository.create(order1);
            await orderRepository.create(order2);

            const query = new OrderQuery(1, '0', 'PENDING');
            const result = await orderService.list(query);
            expect(result.orders.length).toBe(1);
            expect(result.orders[0].id).toBe('ord_123');
            expect(result.nextCursor).toBe('1');
        });
    });

    describe('update-valid-transition-increments-version', () => {
        it('should update the order and increment version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                1
            );

            const result = await orderService.update('ord_123', input, 1);
            expect(result.status).toBe('CONFIRMED');
            expect(result.version).toBe(2);
            expect(result.createdAt).toBe('2023-01-01T00:00:00.000Z');
            expect(result.updatedAt).toBe('2023-01-01T00:00:00.000Z');
        });
    });

    describe('delete-existing-uses-expected-version', () => {
        it('should delete the order using expected version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            await orderService.remove('ord_123', 1);
            const deletedOrder = await orderRepository.findById('ord_123');
            expect(deletedOrder).toBeNull();
        });
    });

    describe('invalid-items-rejected-without-write', () => {
        it('should reject invalid items without writing to repository', async () => {
            const input = new OrderInput(undefined, []);
            await expect(orderService.create(input)).rejects.toThrow(OrderValidationError);
        });
    });

    describe('missing-order-raises-not-found', () => {
        it('should raise OrderNotFoundError for missing order', async () => {
            await expect(orderService.getById('ord_nonexistent')).rejects.toThrow(OrderNotFoundError);
        });
    });

    describe('stale-version-raises-conflict-without-overwrite', () => {
        it('should raise OrderConflictError for stale version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                2 // Wrong version
            );

            await expect(orderService.update('ord_123', input, 2)).rejects.toThrow(OrderConflictError);
        });
    });

    describe('invalid-transition-rejected', () => {
        it('should reject invalid status transition', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING', // Invalid transition
                1
            );

            await expect(orderService.update('ord_123', input, 1)).rejects.toThrow(OrderValidationError);
        });
    });
});

// === ARCHIVO: app/src/acceptance/f3.test.ts ===
import { describe, it, expect, beforeEach } from 'vitest';
import { OrderQueryPlanner } from '../../src/application/orders/OrderQueryPlanner';
import { OrderQuery } from '../../src/domain/models/OrderQuery';
import { InvalidPaginationError } from '../../src/domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../src/domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../src/domain/errors/CursorFilterMismatchError';

class DeterministicCursorCodec implements CursorCodec {
    private readonly payloads: Record<string, any>;

    constructor(payloads: Record<string, any> = {}) {
        this.payloads = payloads;
    }

    encode(payload: any): string {
        return Buffer.from(JSON.stringify(payload)).toString('base64');
    }

    decode(cursor: string): any {
        const payload = JSON.parse(Buffer.from(cursor, 'base64').toString('utf-8'));
        if (this.payloads[cursor] !== undefined) {
            return this.payloads[cursor];
        }
        return payload;
    }
}

describe('OrderQueryPlanner', () => {
    let planner: OrderQueryPlanner;
    let cursorCodec: DeterministicCursorCodec;

    beforeEach(() => {
        cursorCodec = new DeterministicCursorCodec();
        planner = new OrderQueryPlanner(cursorCodec, {
            defaultLimit: 20,
            maxLimit: 100
        });
    });

    describe('default-plan-is-bounded-query', () => {
        it('should produce a query plan with default limit and no cursor', () => {
            const query = new OrderQuery();
            const plan = planner.planList(query);

            expect(plan.limit).toBe(20);
            expect(plan.exclusiveStartKey).toBeUndefined();
            expect(plan.indexName).toBe('entityType-createdAt-index');
            expect(plan.keyConditionExpression).toBe('entityType = :entityType');
            expect(plan.expressionAttributeValues[':entityType']).toBe('Order');
            expect(plan.filterExpression).toBeUndefined();
            expect(plan.scanIndexForward).toBe(false);
        });
    });

    describe('valid-cursor-round-trip', () => {
        it('should decode cursor and use exclusiveStartKey', () => {
            const cursorPayload = {
                exclusiveStartKey: { orderId: 'test-order', createdAt: '2023-01-01T00:00:00.000Z' },
                filterHash: 'no-filter'
            };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor);
            const plan = planner.planList(query);

            expect(plan.exclusiveStartKey).toEqual(cursorPayload.exclusiveStartKey);
            expect(plan.filterExpression).toBeUndefined();
        });
    });

    describe('oversized-limit-is-capped', () => {
        it('should cap limit to maxLimit', () => {
            const query = new OrderQuery(500);
            const plan = planner.planList(query);

            expect(plan.limit).toBe(100);
        });
    });

    describe('invalid-limit-rejected', () => {
        it('should throw InvalidPaginationError for non-positive limits', () => {
            const query = new OrderQuery(0);
            expect(() => planner.planList(query)).toThrow(InvalidPaginationError);
        });

        it('should throw InvalidPaginationError for fractional limits', () => {
            const query = new OrderQuery(10.5);
            expect(() => planner.planList(query)).toThrow(InvalidPaginationError);
        });
    });

    describe('malformed-or-tampered-cursor-rejected', () => {
        it('should throw InvalidOrderCursorError for malformed cursor', () => {
            const query = new OrderQuery(undefined, 'invalid-cursor');
            expect(() => planner.planList(query)).toThrow(InvalidOrderCursorError);
        });

        it('should throw InvalidOrderCursorError for cursor with missing fields', () => {
            const cursorPayload = { exclusiveStartKey: {} };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor);
            expect(() => planner.planList(query)).toThrow(InvalidOrderCursorError);
        });
    });

    describe('cursor-from-different-filter-rejected', () => {
        it('should throw CursorFilterMismatchError when cursor filter does not match', () => {
            const cursorPayload = {
                exclusiveStartKey: { orderId: 'test-order', createdAt: '2023-01-01T00:00:00.000Z' },
                filterHash: 'status:PENDING'
            };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor, 'COMPLETED');
            expect(() => planner.planList(query)).toThrow(CursorFilterMismatchError);
        });
    });
});

// === ARCHIVO: app/src/acceptance/f4.test.ts ===
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DynamoHealthProbe } from '../../src/infrastructure/health/DynamoHealthProbe';
import { HealthStatus } from '../../src/domain/models/HealthStatus';

class MockDynamoDBClient {
    private readonly response: any;
    private readonly error?: Error;

    constructor(response: any, error?: Error) {
        this.response = response;
        this.error = error;
    }

    describeTable(params: any, options?: any) {
        return {
            promise: () => {
                if (this.error) {
                    return Promise.reject(this.error);
                }
                return Promise.resolve(this.response);
            }
        };
    }
}

describe('DynamoHealthProbe', () => {
    let probe: DynamoHealthProbe;
    const tableName = 'OrdersTable';

    describe('active-table-is-ready', () => {
        it('should return healthy for ACTIVE table', async () => {
            const mockClient = new MockDynamoDBClient({
                Table: {
                    TableStatus: 'ACTIVE'
                }
            });

            probe = new DynamoHealthProbe(mockClient as any, tableName, 1000);
            const status = await probe.check();

            expect(status.status).toBe('healthy');
            expect(status.detail).toContain('is active');
        });
    });

    describe('non-active-table-is-not-ready', () => {
        it('should return unhealthy for CREATING table', async () => {
            const mockClient = new MockDynamoDBClient({
                Table: {
                    TableStatus: 'CREATING'
                }
            });

            probe = new DynamoHealthProbe(mockClient as any, tableName, 1000);
            const status = await probe.check();

            expect(status.status).toBe('unhealthy');
            expect(status.detail).toContain('is not active');
        });

        it('should return unhealthy for UPDATING table', async () => {
            const mockClient = new MockDynamoDBClient({
                Table: {
                    TableStatus: 'UPDATING'
                }
            });

            probe = new DynamoHealthProbe(mockClient as any, tableName, 1000);
            const status = await probe.check();

            expect(status.status).toBe('unhealthy');
            expect(status.detail).toContain('is not active');
        });
    });

    describe('missing-table-is-not-ready', () => {
        it('should return unhealthy for missing table', async () => {
            const mockClient = new MockDynamoDBClient({}, new Error('ResourceNotFoundException'));

            probe = new DynamoHealthProbe(mockClient as any, tableName, 1000);
            const status = await probe.check();

            expect(status.status).toBe('unhealthy');
            expect(status.detail).toContain('not found');
        });
    });

    describe('timeout-or-throttling-is-not-ready', () => {
        it('should return unhealthy on timeout', async () => {
            const mockClient = new MockDynamoDBClient({}, new Error('TimeoutError'));

            probe = new DynamoHealthProbe(mockClient as any, tableName, 10);
            const status = await probe.check();

            expect(status.status).toBe('unhealthy');
            expect(status.detail).toContain('Timeout');
        });

        it('should return unhealthy on throttling', async () => {
            const mockClient = new MockDynamoDBClient({}, new Error('ThrottlingException'));

            probe = new DynamoHealthProbe(mockClient as any, tableName, 1000);
            const status = await probe.check();

            expect(status.status).toBe('unhealthy');
            expect(status.detail).toContain('throttling');
        });
    });
});

// === ARCHIVO: app/src/domain/models/OrderPage.ts ===
import { Order } from './Order';

export class OrderPage {
  readonly orders: Order[];
  readonly nextCursor?: string;
  readonly limit: number;

  constructor(orders: Order[], limit: number, nextCursor?: string) {
    if (!Array.isArray(orders) || orders.some(order => !(order instanceof Order))) {
      throw new Error('Invalid orders');
    }
    if (typeof limit !== 'number' || limit <= 0) {
      throw new Error('Invalid limit');
    }
    if (nextCursor !== undefined && (typeof nextCursor !== 'string' || nextCursor.trim() === '')) {
      throw new Error('Invalid nextCursor');
    }

    this.orders = orders;
    this.limit = limit;
    this.nextCursor = nextCursor;
  }
}

// === ARCHIVO: app/src/domain/models/OrderQueryPlan.ts ===
export class OrderQueryPlan {
  readonly limit: number;
  readonly exclusiveStartKey?: Record<string, any>;
  readonly filterExpression?: string;
  readonly expressionAttributeValues?: Record<string, any>;

  constructor(
    limit: number,
    exclusiveStartKey?: Record<string, any>,
    filterExpression?: string,
    expressionAttributeValues?: Record<string, any>
  ) {
    if (typeof limit !== 'number' || limit <= 0) {
      throw new Error('Invalid limit');
    }

    this.limit = limit;
    this.exclusiveStartKey = exclusiveStartKey;
    this.filterExpression = filterExpression;
    this.expressionAttributeValues = expressionAttributeValues;
  }
}

// === ARCHIVO: app/src/domain/models/OrderId.ts ===
import { ValidationError } from '../errors/ValidationError';

// Identificador de orden con formato "ord_<uuid>".
// La validación vive en el dominio para no depender de la capa de aplicación.
export class OrderId {
  private static readonly PREFIX = 'ord_';
  private static readonly UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  readonly value: string;

  constructor(value: string) {
    if (typeof value !== 'string' || !value.startsWith(OrderId.PREFIX)) {
      throw new ValidationError('Invalid OrderId format');
    }
    const uuidPart = value.substring(OrderId.PREFIX.length);
    if (!OrderId.UUID_PATTERN.test(uuidPart)) {
      throw new ValidationError('Invalid OrderId UUID');
    }
    this.value = value;
  }

  static isWellFormed(value: string): boolean {
    if (typeof value !== 'string' || !value.startsWith(OrderId.PREFIX)) {
      return false;
    }
    return OrderId.UUID_PATTERN.test(value.substring(OrderId.PREFIX.length));
  }

  static fromUuid(uuid: string): OrderId {
    return new OrderId(OrderId.PREFIX + uuid);
  }

  get uuid(): string {
    return this.value.substring(OrderId.PREFIX.length);
  }

  equals(other: OrderId): boolean {
    return other instanceof OrderId && other.value === this.value;
  }

  toString(): string {
    return this.value;
  }
}

// === ARCHIVO: app/src/domain/models/HealthStatus.ts ===
export class HealthStatus {
  readonly status: string;
  readonly checkedAt: string;
  readonly detail?: string;

  constructor(status: string, checkedAt: string, detail?: string) {
    if (typeof status !== 'string' || status.trim() === '') {
      throw new Error('Invalid status');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(checkedAt)) {
      throw new Error('Invalid checkedAt format');
    }
    if (detail !== undefined && (typeof detail !== 'string' || detail.trim() === '')) {
      throw new Error('Invalid detail');
    }

    this.status = status;
    this.checkedAt = checkedAt;
    this.detail = detail;
  }
}

// === ARCHIVO: app/src/domain/models/MetricsSnapshot.ts ===
import { ValidationError } from '../errors/ValidationError';

export class MetricsSnapshot {
    readonly uptimeSeconds: number;
    readonly memoryRssBytes: number;
    readonly readinessChecksTotal: number;
    readonly collectedAt: string;

    constructor(
        uptimeSeconds: number,
        memoryRssBytes: number,
        readinessChecksTotal: number,
        collectedAt: string
    ) {
        if (typeof uptimeSeconds !== 'number' || uptimeSeconds < 0) {
            throw new ValidationError('Invalid uptimeSeconds');
        }
        if (typeof memoryRssBytes !== 'number' || memoryRssBytes < 0) {
            throw new ValidationError('Invalid memoryRssBytes');
        }
        if (typeof readinessChecksTotal !== 'number' || readinessChecksTotal < 0) {
            throw new ValidationError('Invalid readinessChecksTotal');
        }
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(collectedAt)) {
            throw new ValidationError('Invalid collectedAt');
        }

        this.uptimeSeconds = uptimeSeconds;
        this.memoryRssBytes = memoryRssBytes;
        this.readinessChecksTotal = readinessChecksTotal;
        this.collectedAt = collectedAt;
    }
}

// === ARCHIVO: app/src/domain/errors/OrderValidationError.ts ===
export class OrderValidationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'OrderValidationError';
    }
}

// === ARCHIVO: app/src/domain/errors/OrderNotFoundError.ts ===
export class OrderNotFoundError extends Error {
    constructor(orderId: string) {
        super(`Order with id ${orderId} not found`);
        this.name = 'OrderNotFoundError';
    }
}

// === ARCHIVO: app/src/domain/errors/OrderConflictError.ts ===
export class OrderConflictError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'OrderConflictError';
    }
}

// === ARCHIVO: app/src/domain/errors/OrderRepositoryUnavailableError.ts ===
/**
 * Error lanzado cuando el repositorio de órdenes no está disponible
 * o experimenta throttling, impidiendo operaciones de persistencia.
 */
export class OrderRepositoryUnavailableError extends Error {
    constructor(message: string = 'Order repository is currently unavailable') {
        super(message);
        this.name = 'OrderRepositoryUnavailableError';
    }
}

// === ARCHIVO: app/src/domain/errors/OrderIdGenerationError.ts ===
/**
 * Error lanzado cuando falla la generación de un identificador de orden,
 * evitando que se devuelvan identificadores parciales o inválidos.
 */
export class OrderIdGenerationError extends Error {
    constructor(message: string = 'Failed to generate order identifier') {
        super(message);
        this.name = 'OrderIdGenerationError';
    }
}

// === ARCHIVO: app/src/domain/errors/InvalidPaginationError.ts ===
/**
 * Error lanzado cuando los parámetros de paginación están fuera
 * del rango permitido (ej: límite negativo o excesivo).
 */
export class InvalidPaginationError extends Error {
    constructor(message: string = 'Invalid pagination parameters') {
        super(message);
        this.name = 'InvalidPaginationError';
    }
}

// === ARCHIVO: app/src/domain/errors/InvalidOrderCursorError.ts ===
/**
 * Error lanzado cuando un cursor de paginación está corrupto,
 * manipulado o pertenece a otra consulta.
 */
export class InvalidOrderCursorError extends Error {
    constructor(message: string = 'Invalid or corrupted order cursor') {
        super(message);
        this.name = 'InvalidOrderCursorError';
    }
}

// === ARCHIVO: app/src/domain/errors/CursorFilterMismatchError.ts ===
import { DomainError } from './DomainError';

export class CursorFilterMismatchError extends DomainError {
    constructor() {
        super('El cursor proporcionado no corresponde al filtro u orden actual de la consulta');
        Object.setPrototypeOf(this, CursorFilterMismatchError.prototype);
    }
}

// === ARCHIVO: app/src/application/ports/OrderUseCase.ts ===
import { Order } from '../../domain/models/Order';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';

export interface OrderUseCase {
    create(input: OrderInput): Promise<Order>;
    list(query: OrderQuery): Promise<OrderPage>;
    getById(orderId: string): Promise<Order>;
    update(orderId: string, input: OrderUpdateInput, expectedVersion: number): Promise<Order>;
    remove(orderId: string, expectedVersion: number): Promise<void>;
}

// === ARCHIVO: app/src/application/ports/OrderRepository.ts ===
import { Order } from '../../domain/models/Order';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';

export interface OrderRepository {
    create(order: Order): Promise<Order>;
    findById(orderId: string): Promise<Order | null>;
    list(query: OrderQuery): Promise<OrderPage>;
    update(order: Order, expectedVersion: number): Promise<Order>;
    delete(orderId: string, expectedVersion: number): Promise<void>;
}

// === ARCHIVO: app/src/application/ports/IdGenerator.ts ===
export interface IdGenerator {
    generate(): string;
    isValid(value: string): boolean;
}

// === ARCHIVO: app/src/application/ports/RandomUuidSource.ts ===
/**
 * Puerto para la generación de UUIDs aleatorios.
 * Permite inyectar implementaciones que simulen fallos o generen UUIDs deterministas para pruebas.
 */
export interface RandomUuidSource {
    /**
     * Genera un nuevo UUID aleatorio.
     * @returns Promise que resuelve con el UUID generado.
     * @throws {OrderIdGenerationError} Si la generación falla.
     */
    generate(): Promise<string>;
}

// === ARCHIVO: app/src/application/ports/Clock.ts ===
/**
 * Puerto para obtener timestamps en formato ISO-8601 UTC.
 * Permite inyectar implementaciones que simulen tiempos fijos para pruebas.
 */
export interface Clock {
    /**
     * Obtiene el timestamp actual en formato ISO-8601 UTC.
     * @returns Promise que resuelve con el timestamp.
     */
    now(): Promise<string>;
}

// === ARCHIVO: app/src/application/ports/CursorCodec.ts ===
/**
 * Puerto para codificar y decodificar cursores opacos usados en paginación.
 * Los cursores incluyen información sobre el filtro y el orden de la consulta.
 */
export interface CursorCodec {
    /**
     * Codifica un payload de cursor a una cadena opaca.
     * @param payload Payload del cursor (ej: ExclusiveStartKey y filtro).
     * @returns Cursor codificado como string.
     */
    encode(payload: CursorPayload): string;

    /**
     * Decodifica un cursor opaco a su payload original.
     * @param cursor Cursor codificado.
     * @returns Payload del cursor.
     * @throws {InvalidOrderCursorError} Si el cursor es inválido o corrupto.
     */
    decode(cursor: string): CursorPayload;
}

/**
 * Payload de un cursor, usado para paginación en DynamoDB.
 */
export interface CursorPayload {
    readonly exclusiveStartKey: Record<string, any>;
    readonly filterHash: string;
}

// === ARCHIVO: app/src/application/ports/ReadinessProbe.ts ===
import { HealthStatus } from '../../domain/models/HealthStatus';

/**
 * Puerto para verificar la disponibilidad de dependencias externas.
 * Implementado por sondas que verifican la salud de servicios como DynamoDB.
 */
export interface ReadinessProbe {
    /**
     * Verifica el estado de la dependencia.
     * @returns Promise que resuelve con el estado de salud.
     */
    check(): Promise<HealthStatus>;
}

// === ARCHIVO: app/src/application/ports/MetricsReader.ts ===
import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';

export interface MetricsReader {
    getMetrics(): Promise<MetricsSnapshot>;
}

// === ARCHIVO: app/src/interfaces/http/OrderController.ts ===
import { Request, Response } from 'express';
import { OrderUseCase } from '../../application/ports/OrderUseCase';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { MetricsReader } from '../../application/ports/MetricsReader';
import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';

export class OrderController {
    private readonly orderUseCase: OrderUseCase;
    private readonly metricsReader: MetricsReader;

    constructor(orderUseCase: OrderUseCase, metricsReader: MetricsReader) {
        this.orderUseCase = orderUseCase;
        this.metricsReader = metricsReader;
    }

    async createOrder(req: Request, res: Response): Promise<void> {
        try {
            const input = new OrderInput(req.body.orderId, req.body.items);
            const order = await this.orderUseCase.create(input);
            res.status(201).json(order);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async listOrders(req: Request, res: Response): Promise<void> {
        try {
            const query = new OrderQuery(
                req.query.limit ? Number(req.query.limit) : undefined,
                req.query.cursor as string | undefined,
                req.query.status as string | undefined
            );
            const ordersPage = await this.orderUseCase.list(query);
            res.status(200).json(ordersPage);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async getOrderById(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            const order = await this.orderUseCase.getById(orderId);
            if (!order) {
                res.status(404).json({ code: 'NOT_FOUND', message: 'Order not found' });
                return;
            }
            res.status(200).json(order);
        } catch (error) {
            if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async updateOrder(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            const input = new OrderUpdateInput(req.body.items, req.body.status, req.body.version);
            const order = await this.orderUseCase.update(orderId, input, req.body.version);
            res.status(200).json(order);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async deleteOrder(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            await this.orderUseCase.remove(orderId, req.body.version);
            res.status(204).send();
        } catch (error) {
            if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async getMetrics(req: Request, res: Response): Promise<void> {
        try {
            const metrics: MetricsSnapshot = await this.metricsReader.getMetrics();
            res.status(200).json(metrics);
        } catch (error) {
            res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
        }
    }
}

// === ARCHIVO: app/src/interfaces/http/HealthController.ts ===
import { Request, Response } from 'express';
import { MetricsReader } from '../../application/ports/MetricsReader';
import { ReadinessProbe } from '../../application/ports/ReadinessProbe';
import { HealthStatus } from '../../domain/models/HealthStatus';
import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';

export class HealthController {
    private readonly metricsReader: MetricsReader;
    private readonly readinessProbe: ReadinessProbe;

    constructor(metricsReader: MetricsReader, readinessProbe: ReadinessProbe) {
        this.metricsReader = metricsReader;
        this.readinessProbe = readinessProbe;
    }

    async getLiveness(req: Request, res: Response): Promise<void> {
        const status = new HealthStatus('UP', new Date().toISOString());
        res.status(200).json(status);
    }

    async getReadiness(req: Request, res: Response): Promise<void> {
        try {
            const healthStatus = await this.readinessProbe.check();
            if (healthStatus.status === 'UP') {
                res.status(200).json(healthStatus);
            } else {
                res.status(503).json(healthStatus);
            }
        } catch (error) {
            const status = new HealthStatus('DOWN', new Date().toISOString(), 'Readiness check failed');
            res.status(503).json(status);
        }
    }

    async getMetrics(req: Request, res: Response): Promise<void> {
        try {
            const metrics = await this.metricsReader.getMetrics();
            res.status(200).json(metrics);
        } catch (error) {
            const snapshot = new MetricsSnapshot(0, 0, 0, new Date().toISOString());
            res.status(500).json(snapshot);
        }
    }
}

// === ARCHIVO: app/src/infrastructure/aws/AwsClients.ts ===
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { EnvConfig } from "../../config/env";

export interface AppConfig extends EnvConfig {
    awsAccessKeyId: string;
    awsSecretAccessKey: string;
}

// Lee la configuración AWS desde variables de entorno del servidor; nunca se escriben credenciales en el código.
export function loadConfig(): AppConfig {
    const env = process.env;
    return {
        port: parseInt(env.PORT || '3000', 10),
        awsRegion: env.AWS_REGION || '',
        dynamodbTableName: env.DYNAMODB_TABLE_NAME || '',
        dynamodbEndpoint: env.DYNAMODB_ENDPOINT,
        awsAccessKeyId: env.AWS_ACCESS_KEY_ID || '',
        awsSecretAccessKey: env.AWS_SECRET_ACCESS_KEY || ''
    };
}

export function createDynamoDBClient(config: AppConfig): DynamoDBClient {
    return new DynamoDBClient({
        region: config.awsRegion,
        endpoint: config.dynamodbEndpoint,
        credentials: {
            accessKeyId: config.awsAccessKeyId,
            secretAccessKey: config.awsSecretAccessKey,
        },
    });
}

export function createDynamoDBDocumentClient(dynamoDbClient: DynamoDBClient): DynamoDBDocumentClient {
    return DynamoDBDocumentClient.from(dynamoDbClient);
}

// Cachea un único cliente por proceso para reutilizar conexiones HTTP con DynamoDB.
export class AwsClients {
    private static dynamoDbClientInstance?: DynamoDBClient;
    private static documentClientInstance?: DynamoDBDocumentClient;

    static getDynamoDbClient(config: AppConfig): DynamoDBClient {
        if (!AwsClients.dynamoDbClientInstance) {
            AwsClients.dynamoDbClientInstance = createDynamoDBClient(config);
        }
        return AwsClients.dynamoDbClientInstance;
    }

    static getDocumentClient(config: AppConfig): DynamoDBDocumentClient {
        if (!AwsClients.documentClientInstance) {
            const dynamoDbClient = AwsClients.getDynamoDbClient(config);
            AwsClients.documentClientInstance = createDynamoDBDocumentClient(dynamoDbClient);
        }
        return AwsClients.documentClientInstance;
    }
}

export { DynamoDBClient };

// === ARCHIVO: app/src/infrastructure/identity/CryptoRandomUuidSource.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RandomUuidSource } from "../../application/ports/RandomUuidSource";
import { OrderIdGenerationError } from "../../domain/errors/OrderIdGenerationError";

export class CryptoRandomUuidSource implements RandomUuidSource {
    async generate(): Promise<string> {
      throw new Error('TODO(reto): generate');
    }
}

// === ARCHIVO: app/src/infrastructure/time/SystemClock.ts ===
import { Clock } from "../../application/ports/Clock";

export class SystemClock implements Clock {
    now(): string {
        return new Date().toISOString();
    }
}

// === ARCHIVO: app/src/infrastructure/persistence/dynamo/Base64OrderCursorCodec.ts ===
import { CursorCodec, CursorPayload } from "../../../application/ports/CursorCodec";
import { InvalidOrderCursorError } from "../../../domain/errors/InvalidOrderCursorError";

/**
 * Codifica y decodifica cursores opacos de paginación en base64.
 * El cursor es opaco para el cliente: solo el planificador decide si el filtro coincide.
 */
export class Base64OrderCursorCodec implements CursorCodec {
    encode(payload: CursorPayload): string {
        try {
            const jsonString = JSON.stringify(payload);
            return Buffer.from(jsonString, "utf-8").toString("base64");
        } catch (error) {
            throw new InvalidOrderCursorError("No se pudo codificar el cursor de paginación");
        }
    }

    decode(encoded: string): CursorPayload {
        if (typeof encoded !== "string" || encoded.length === 0) {
            throw new InvalidOrderCursorError("El cursor de paginación está vacío");
        }

        let parsed: unknown;
        try {
            const jsonString = Buffer.from(encoded, "base64").toString("utf-8");
            parsed = JSON.parse(jsonString);
        } catch (error) {
            throw new InvalidOrderCursorError("El cursor de paginación está corrupto");
        }

        if (!this.isCursorPayload(parsed)) {
            throw new InvalidOrderCursorError("El cursor de paginación tiene una estructura inválida");
        }

        return {
            exclusiveStartKey: parsed.exclusiveStartKey,
            filterHash: parsed.filterHash,
        };
    }

    computeFilterHash(statusFilter?: string): string {
        return statusFilter ? `status:${statusFilter}` : "all";
    }

    private isCursorPayload(value: unknown): value is CursorPayload {
        if (typeof value !== "object" || value === null || Array.isArray(value)) {
            return false;
        }
        const candidate = value as Record<string, unknown>;
        const startKey = candidate.exclusiveStartKey;
        const hasValidKey = typeof startKey === "object" && startKey !== null && !Array.isArray(startKey);
        const hasValidHash = typeof candidate.filterHash === "string";
        return hasValidKey && hasValidHash;
    }
}

// === ARCHIVO: app/src/infrastructure/persistence/memory/InMemoryOrderRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../../domain/models/Order';
import { OrderItem } from '../../../domain/models/OrderItem';
import { OrderQuery } from '../../../domain/models/OrderQuery';
import { OrderPage } from '../../../domain/models/OrderPage';
import { OrderRepository } from '../../../application/ports/OrderRepository';
import { OrderNotFoundError } from '../../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../../domain/errors/OrderConflictError';
import { OrderService } from '../../../application/orders/OrderService';
import { DynamoOrderRepository } from '../dynamo/DynamoOrderRepository';

export class InMemoryOrderRepository implements OrderRepository {
    private readonly orderService: OrderService;
    private readonly dynamoOrderRepository: DynamoOrderRepository;

    constructor(orderService: OrderService, dynamoOrderRepository: DynamoOrderRepository) {
        this.orderService = orderService;
        this.dynamoOrderRepository = dynamoOrderRepository;
    }

    async create(order: Order): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    async findById(orderId: string): Promise<Order | null> {
      throw new Error('TODO(reto): findById');
    }

    async list(query: OrderQuery): Promise<OrderPage> {
      throw new Error('TODO(reto): list');
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    async delete(orderId: string, expectedVersion: number): Promise<void> {
        return this.dynamoOrderRepository.delete(orderId, expectedVersion);
    }
}

// === ARCHIVO: app/src/infrastructure/observability/ProcessMetricsReader.ts ===
import { MetricsReader } from '../../application/ports/MetricsReader';
import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';
import process from 'process';

export class ProcessMetricsReader implements MetricsReader {
    private readonly startupTime: number;

    constructor() {
        this.startupTime = Date.now();
    }

    async getMetrics(): Promise<MetricsSnapshot> {
        const uptimeSeconds = Math.floor((Date.now() - this.startupTime) / 1000);
        const memoryRssBytes = process.memoryUsage().rss;
        const readinessChecksTotal = 1; // Simplified for this implementation

        return {
            uptimeSeconds,
            memoryRssBytes,
            readinessChecksTotal,
            collectedAt: new Date().toISOString()
        };
    }

    async checkReadiness(): Promise<boolean> {
        try {
            // Simulate a readiness check that could fail
            await new Promise(resolve => setTimeout(resolve, 10));
            return true;
        } catch (error) {
            return false;
        }
    }
}

// === ARCHIVO: app/src/config/env.ts ===
import dotenv from 'dotenv';
import { ValidationError } from '../domain/errors/ValidationError';

dotenv.config();

export interface EnvConfig {
    port: number;
    awsRegion: string;
    dynamodbTableName: string;
    dynamodbEndpoint?: string;
}

export interface AppConfig extends EnvConfig {
    awsAccessKeyId: string;
    awsSecretAccessKey: string;
}

function validateEnv(): EnvConfig {
    const port = parseInt(process.env.PORT || '3000', 10);
    const awsRegion = process.env.AWS_REGION;
    const dynamodbTableName = process.env.DYNAMODB_TABLE_NAME;
    const dynamodbEndpoint = process.env.DYNAMODB_ENDPOINT;

    if (isNaN(port) || port <= 0 || port > 65535) {
        throw new ValidationError('Invalid PORT environment variable');
    }
    if (!awsRegion || typeof awsRegion !== 'string') {
        throw new ValidationError('Invalid AWS_REGION environment variable');
    }
    if (!dynamodbTableName || typeof dynamodbTableName !== 'string') {
        throw new ValidationError('Invalid DYNAMODB_TABLE_NAME environment variable');
    }

    return {
        port,
        awsRegion,
        dynamodbTableName,
        dynamodbEndpoint
    };
}

export function loadConfig(): AppConfig {
    const envConfig = validateEnv();
    const awsAccessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const awsSecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

    if (!awsAccessKeyId || typeof awsAccessKeyId !== 'string') {
        throw new ValidationError('Invalid AWS_ACCESS_KEY_ID environment variable');
    }
    if (!awsSecretAccessKey || typeof awsSecretAccessKey !== 'string') {
        throw new ValidationError('Invalid AWS_SECRET_ACCESS_KEY environment variable');
    }

    return {
        ...envConfig,
        awsAccessKeyId,
        awsSecretAccessKey
    };
}

export const envConfig = validateEnv();

// === ARCHIVO: app/src/config/container.ts ===
import { OrderService } from '../application/orders/OrderService';
import { OrderIdGenerator } from '../application/orders/OrderIdGenerator';
import { OrderQueryPlanner } from '../application/orders/OrderQueryPlanner';
import { OrderRepository } from '../application/ports/OrderRepository';
import { MetricsReader } from '../application/ports/MetricsReader';
import { DynamoOrderRepository } from '../infrastructure/persistence/dynamo/DynamoOrderRepository';
import { ProcessMetricsReader } from '../infrastructure/observability/ProcessMetricsReader';
import { DynamoHealthProbe } from '../infrastructure/health/DynamoHealthProbe';
import { CryptoRandomUuidSource } from '../infrastructure/identity/CryptoRandomUuidSource';
import { SystemClock } from '../infrastructure/time/SystemClock';
import { Base64OrderCursorCodec } from '../infrastructure/persistence/dynamo/Base64OrderCursorCodec';
import { OrderController } from '../interfaces/http/OrderController';
import { HealthController } from '../interfaces/http/HealthController';
import { AwsClients } from '../infrastructure/aws/AwsClients';
import { loadConfig } from './env';
import { IdGenerator } from '../application/ports/IdGenerator';
import { RandomUuidSource } from '../application/ports/RandomUuidSource';
import { CursorCodec, CursorPayload } from '../application/ports/CursorCodec';
import { Clock } from '../application/ports/Clock';

// Adapta el codec Base64 al contrato CursorCodec del puerto de aplicación.
class CursorCodecAdapter implements CursorCodec {
    constructor(private readonly codec: Base64OrderCursorCodec) {}

    encode(payload: CursorPayload): string {
        return this.codec.encode({
            exclusiveStartKey: payload.exclusiveStartKey,
            filterHash: payload.filterHash
        });
    }

    decode(cursor: string): CursorPayload {
        const raw = this.codec.decode(cursor);
        return {
            exclusiveStartKey: raw.exclusiveStartKey,
            filterHash: raw.filterHash
        };
    }
}

// Expone el reloj síncrono del sistema como el puerto Clock asíncrono de la aplicación.
class AsyncClockAdapter implements Clock {
    constructor(private readonly clock: SystemClock) {}

    async now(): Promise<string> {
        return this.clock.now();
    }
}

// Expone el generador de OrderId como IdGenerator de texto plano.
class OrderIdGeneratorAdapter implements IdGenerator {
    constructor(private readonly generator: OrderIdGenerator) {}

    generate(): string {
        return this.generator.generate().value;
    }

    isValid(value: string): boolean {
        return this.generator.isValid(value);
    }
}

// Composición de dependencias: único lugar donde se construye el grafo de objetos.
export class Container {
    private readonly config = loadConfig();
    private readonly dynamoDbClient = AwsClients.getDynamoDbClient(this.config);
    private readonly documentClient = AwsClients.getDocumentClient(this.config);
    private readonly uuidSource: RandomUuidSource = new CryptoRandomUuidSource();
    private readonly clock: Clock = new AsyncClockAdapter(new SystemClock());
    private readonly cursorCodec: CursorCodec = new CursorCodecAdapter(new Base64OrderCursorCodec());
    private readonly processMetricsReader = new ProcessMetricsReader();
    private readonly dynamoHealthProbe = new DynamoHealthProbe(this.dynamoDbClient, this.config.dynamodbTableName, 2000);

    private readonly orderRepository: OrderRepository = new DynamoOrderRepository(
        this.documentClient,
        this.config.dynamodbTableName
    );

    private readonly orderIdGenerator: IdGenerator = new OrderIdGeneratorAdapter(
        new OrderIdGenerator(this.uuidSource)
    );

    private readonly orderQueryPlanner = new OrderQueryPlanner(this.cursorCodec, {
        defaultLimit: 10,
        maxLimit: 100
    });

    private readonly orderService = new OrderService(
        this.orderRepository,
        this.orderIdGenerator,
        this.clock
    );

    private readonly orderController = new OrderController(
        this.orderService,
        this.processMetricsReader
    );

    private readonly healthController = new HealthController(
        this.processMetricsReader,
        this.dynamoHealthProbe
    );

    public getOrderController(): OrderController {
        return this.orderController;
    }

    public getHealthController(): HealthController {
        return this.healthController;
    }

    public getOrderService(): OrderService {
        return this.orderService;
    }

    public getOrderQueryPlanner(): OrderQueryPlanner {
        return this.orderQueryPlanner;
    }

    public getMetricsReader(): MetricsReader {
        return this.processMetricsReader;
    }
}

export function createContainer(): Container {
    return new Container();
}

// === ARCHIVO: app/src/interfaces/http/errorHandler.ts ===
import { Request, Response, NextFunction } from 'express';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderRepositoryUnavailableError } from '../../domain/errors/OrderRepositoryUnavailableError';
import { InvalidPaginationError } from '../../domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../domain/errors/CursorFilterMismatchError';
import { OrderIdGenerationError } from '../../domain/errors/OrderIdGenerationError';

// Express no declara `id` en Request: el identificador de petición, si otro middleware lo asigna, se lee de forma segura.
type RequestWithId = Request & { id?: string };

function requestIdOf(req: Request): string | undefined {
    return (req as RequestWithId).id;
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
    console.error(`Error processing request ${req.method} ${req.path}:`, err);

    if (err instanceof OrderValidationError) {
        res.status(400).json({
            code: 'VALIDATION_ERROR',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderNotFoundError) {
        res.status(404).json({
            code: 'NOT_FOUND',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderConflictError) {
        res.status(409).json({
            code: 'CONFLICT',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderRepositoryUnavailableError) {
        res.status(503).json({
            code: 'SERVICE_UNAVAILABLE',
            message: 'Order repository is currently unavailable',
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof InvalidPaginationError) {
        res.status(400).json({
            code: 'INVALID_PAGINATION',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof InvalidOrderCursorError) {
        res.status(400).json({
            code: 'INVALID_CURSOR',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof CursorFilterMismatchError) {
        res.status(400).json({
            code: 'CURSOR_FILTER_MISMATCH',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderIdGenerationError) {
        res.status(500).json({
            code: 'ID_GENERATION_ERROR',
            message: 'Failed to generate order ID',
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof SyntaxError) {
        res.status(400).json({
            code: 'INVALID_JSON',
            message: 'Invalid JSON payload',
            requestId: requestIdOf(req)
        });
        return;
    }

    res.status(500).json({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
        requestId: requestIdOf(req)
    });
}

export function notFoundHandler(req: Request, res: Response): void {
    res.status(404).json({
        code: 'NOT_FOUND',
        message: `Path ${req.path} not found`,
        requestId: requestIdOf(req)
    });
}

// === ARCHIVO: app/src/app.ts ===
import express, { Express, Request, Response, NextFunction } from 'express';
import { Container } from './config/container';
import { errorHandler } from './interfaces/http/errorHandler';
import { HealthController } from './interfaces/http/HealthController';
import { OrderController } from './interfaces/http/OrderController';

export function createApp(container: Container): Express {
    const app = express();

    // Middleware
    app.use(express.json());

    // Controllers
    const healthController = container.getHealthController();
    const orderController = container.getOrderController();

    // Routes
    app.post('/orders', (req: Request, res: Response, next: NextFunction) =>
        orderController.createOrder(req, res).catch(next)
    );
    app.get('/orders', (req: Request, res: Response, next: NextFunction) =>
        orderController.listOrders(req, res).catch(next)
    );
    app.get('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.getOrderById(req, res).catch(next)
    );
    app.put('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.updateOrder(req, res).catch(next)
    );
    app.delete('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.deleteOrder(req, res).catch(next)
    );
    app.get('/health/live', (req: Request, res: Response, next: NextFunction) =>
        healthController.getLiveness(req, res).catch(next)
    );
    app.get('/health/ready', (req: Request, res: Response, next: NextFunction) =>
        healthController.getReadiness(req, res).catch(next)
    );
    app.get('/metrics', (req: Request, res: Response, next: NextFunction) =>
        orderController.getMetrics(req, res).catch(next)
    );

    // Error handling
    app.use(errorHandler);

    return app;
}

// === ARCHIVO: app/src/main.ts ===
import { loadConfig } from './config/env';
import { createContainer } from './config/container';
import { createApp } from './app';

async function main() {
    try {
        const config = loadConfig();
        const container = createContainer();
        const app = createApp(container);

        const server = app.listen(config.port, () => {
            console.log(`Server running on http://localhost:${config.port}`);
        });

        // Handle graceful shutdown
        process.on('SIGTERM', () => {
            console.log('SIGTERM received. Shutting down gracefully...');
            server.close(() => {
                console.log('Server closed');
                process.exit(0);
            });
        });

        process.on('SIGINT', () => {
            console.log('SIGINT received. Shutting down gracefully...');
            server.close(() => {
                console.log('Server closed');
                process.exit(0);
            });
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

main();

// === ARCHIVO: app/src/domain/errors/ValidationError.ts ===
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// === ARCHIVO: app/src/domain/errors/DomainError.ts ===
export abstract class DomainError extends Error {
    protected constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, DomainError.prototype);
    }
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/variables.tf ===
variable "project_name" {
  description = "Nombre corto del proyecto. Se usa como prefijo de los recursos y como etiqueta comun para facilitar su identificacion y facturacion."
  type        = string
  default     = "orders-api"

  validation {
    condition     = can(regex("^[a-z0-9-]+$", var.project_name))
    error_message = "El nombre del proyecto solo puede contener minusculas, numeros y guiones."
  }
}

variable "environment" {
  description = "Nombre del ambiente desplegado, por ejemplo dev, staging o prod. Forma parte del nombre y de las etiquetas de los recursos."
  type        = string
  default     = "dev"

  validation {
    condition     = length(trimspace(var.environment)) > 0
    error_message = "El ambiente no puede estar vacio."
  }
}

variable "aws_region" {
  description = "Region AWS donde se despliegan la tabla, el servicio y los recursos de observabilidad. Debe coincidir con la region configurada en el proveedor."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre fisico de la tabla DynamoDB que almacena las ordenes. Se recomienda incluir el ambiente para evitar colisiones entre despliegues."
  type        = string
  default     = "orders"

  validation {
    condition     = length(var.table_name) >= 3 && length(var.table_name) <= 255
    error_message = "El nombre de la tabla debe tener entre 3 y 255 caracteres."
  }
}

variable "gsi_name" {
  description = "Nombre del indice secundario global que permite consultar las ordenes por tipo de entidad y fecha de creacion sin ejecutar operaciones Scan."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla. El diseno del reto usa capacidad bajo demanda para evitar aprovisionamiento manual y escalar con la carga de ordenes."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "Este modulo esta disenado para PAY_PER_REQUEST; no se deben definir capacidades fijas para la tabla ni para el indice."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Habilita la recuperacion a un punto en el tiempo para proteger la tabla frente a escrituras o eliminaciones accidentales."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Impide eliminar la tabla y el balanceador mediante Terraform o llamadas directas a la API. Debe permanecer activo en produccion."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente para cifrar la tabla. Si es null se utiliza la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

variable "container_image" {
  description = "Imagen del contenedor que implementa la API de ordenes. Debe exponer el puerto configurado y responder correctamente en la ruta de health check."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
}

variable "container_port" {
  description = "Puerto HTTP en el que escucha el contenedor de la API dentro de la tarea Fargate."
  type        = number
  default     = 8080

  validation {
    condition     = var.container_port > 0 && var.container_port < 65536
    error_message = "El puerto del contenedor debe estar entre 1 y 65535."
  }
}

variable "health_check_path" {
  description = "Ruta HTTP usada por el balanceador para comprobar la salud del servicio. Para la API de ordenes se recomienda apuntar al endpoint de salud que no expone informacion del dominio."
  type        = string
  default     = "/"
}

variable "cpu" {
  description = "Unidades de CPU asignadas a cada tarea Fargate. El valor debe ser una combinacion valida con la memoria configurada."
  type        = number
  default     = 512
}

variable "memory" {
  description = "Memoria en MiB asignada a cada tarea Fargate. El valor debe ser compatible con la CPU seleccionada."
  type        = number
  default     = 1024
}

variable "desired_count" {
  description = "Numero de tareas identicas que deben permanecer activas para atender la API. Un valor mayor que uno permite tolerancia a fallos entre zonas."
  type        = number
  default     = 2

  validation {
    condition     = var.desired_count >= 1
    error_message = "El servicio debe mantener al menos una tarea activa."
  }
}

variable "vpc_id" {
  description = "VPC donde se crean el balanceador y las tareas. Si es null se utiliza la VPC predeterminada de la cuenta, comportamiento destinado a laboratorios."
  type        = string
  default     = null
}

variable "subnet_ids" {
  description = "Subredes para el balanceador y las tareas Fargate. En produccion se deben indicar subredes de al menos dos zonas de disponibilidad."
  type        = list(string)
  default     = []
}

variable "assign_public_ip" {
  description = "Asigna IP publica a las tareas. Es util en subredes publicas de laboratorio; en produccion se prefiere salida mediante NAT y subredes privadas."
  type        = bool
  default     = true
}

variable "allowed_ingress_cidr_blocks" {
  description = "Bloques CIDR autorizados para invocar el listener HTTP del balanceador. En produccion se debe restringir al rango corporativo o colocar una capa de seguridad adicional."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "dynamodb_endpoint" {
  description = "Endpoint alternativo de DynamoDB. Solo debe configurarse para desarrollo local o emuladores; en AWS debe permanecer null para usar el endpoint regional estandar."
  type        = string
  default     = null
}

variable "log_retention_in_days" {
  description = "Dias de retencion del grupo de logs del servicio. Permite controlar costos sin conservar indefinidamente informacion operativa."
  type        = number
  default     = 30
}

variable "enable_container_insights" {
  description = "Activa CloudWatch Container Insights en el cluster para publicar metricas de CPU, memoria, red y tareas sin incluir datos de las ordenes."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Porcentaje de CPU promedio que dispara la alarma operativa del servicio ECS."
  type        = number
  default     = 80
}

variable "alarm_actions" {
  description = "ARNs de acciones de alarma, por ejemplo topicos SNS, que se ejecutan cuando una metrica supera su umbral. Puede quedar vacio en ambientes de prueba."
  type        = list(string)
  default     = []
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de proyecto, ambiente y administracion mediante Terraform."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/dynamodb/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto propietario de la tabla. Se utiliza en las etiquetas obligatorias para identificar el recurso."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente en el que se crea la tabla. Se propaga a las etiquetas y permite separar los costos y las politicas de retencion."
  type        = string
  default     = "dev"
}

variable "table_name" {
  description = "Nombre fisico de la tabla de ordenes. El modulo no agrega sufijos implicitos para que el valor sea completamente predecible."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]+$", var.table_name))
    error_message = "El nombre de la tabla solo admite letras, numeros, punto, guion y guion bajo."
  }
}

variable "gsi_name" {
  description = "Nombre del indice global que almacena entityType como clave de particion y createdAt como clave de ordenacion."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "billing_mode" {
  description = "Modo de capacidad de DynamoDB. Se fija en PAY_PER_REQUEST para que la tabla y el indice escalen sin capacidad aprovisionada."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "El modulo solo admite PAY_PER_REQUEST para mantener la tabla y el GSI sin capacidad manual."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Controla la recuperacion continua de la tabla. Debe estar habilitada en ambientes compartidos y productivos."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Activa la proteccion nativa de DynamoDB contra eliminaciones. Es independiente del ciclo de vida de Terraform y reduce el riesgo de perdida accidental."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "Clave KMS opcional para el cifrado del lado servidor. Si no se informa, DynamoDB utiliza su clave administrada sin costo adicional de configuracion."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales del recurso. Las claves Project, Environment y ManagedBy se agregan siempre desde el modulo."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/dynamodb/main.tf ===
locals {
  mandatory_tags = {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "Terraform"
    Component   = "orders-dynamodb"
  }

  tags = merge(local.mandatory_tags, var.tags)
}

resource "aws_dynamodb_table" "orders" {
  name                        = var.table_name
  billing_mode                = var.billing_mode
  hash_key                    = "orderId"
  table_class                 = "STANDARD"
  deletion_protection_enabled = var.enable_deletion_protection

  attribute {
    name = "orderId"
    type = "S"
  }

  attribute {
    name = "entityType"
    type = "S"
  }

  attribute {
    name = "createdAt"
    type = "S"
  }

  global_secondary_index {
    name            = var.gsi_name
    hash_key        = "entityType"
    range_key       = "createdAt"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = var.enable_point_in_time_recovery
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = var.kms_key_arn
  }

  tags = local.tags
}

// === ARCHIVO: infra/modules/dynamodb/outputs.tf ===
output "table_name" {
  description = "Nombre fisico de la tabla de ordenes. El servicio lo recibe mediante la variable de entorno DYNAMODB_TABLE_NAME."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de ordenes. Se utiliza para construir politicas IAM limitadas al recurso y evitar permisos sobre otras tablas de la cuenta."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador del recurso administrado por Terraform. Es equivalente al nombre de la tabla y resulta util para dependencias explicitas entre modulos."
  value       = aws_dynamodb_table.orders.id
}

output "gsi_name" {
  description = "Nombre del indice entityType-createdAt-index que soporta las consultas de listado sin requerir operaciones Scan."
  value       = var.gsi_name
}

output "gsi_arn" {
  description = "ARN del indice secundario global. Puede entregarse al modulo del servicio para autorizar Query unicamente sobre la tabla y su indice."
  value       = "${aws_dynamodb_table.orders.arn}/index/${var.gsi_name}"
}

// === ARCHIVO: infra/modules/service/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto propietario del servicio. Se utiliza en nombres de recursos, logs y etiquetas."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente del despliegue. Se inyecta al contenedor como variable no sensible y participa en los nombres de los recursos."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "Region AWS que recibe el contenedor para configurar el cliente de DynamoDB y el agente de logs."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre de la tabla DynamoDB entregada por el modulo de persistencia."
  type        = string
  default     = "orders"
}

variable "table_arn" {
  description = "ARN de la tabla de ordenes. Si es null, el modulo lo construye con la cuenta, la region y el nombre de tabla para mantener los modulos desacoplados."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice de consulta. Se usa para construir el ARN exacto autorizado en la politica IAM de la tarea."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "dynamodb_endpoint" {
  description = "Endpoint opcional para DynamoDB Local. Cuando es null no se inyecta la variable y el SDK resuelve el endpoint regional estandar de AWS."
  type        = string
  default     = null
}

variable "container_image" {
  description = "Imagen de la API de ordenes. En un despliegue real se recomienda una etiqueta inmutable publicada por el pipeline de integracion continua."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
}

variable "container_port" {
  description = "Puerto en el que escucha la aplicacion dentro del contenedor y que registra el balanceador como destino."
  type        = number
  default     = 8080

  validation {
    condition     = var.container_port > 0 && var.container_port < 65536
    error_message = "El puerto del contenedor debe estar entre 1 y 65535."
  }
}

variable "health_check_path" {
  description = "Ruta que responde el estado del servicio. No debe consultar ni devolver ordenes, clientes u otros datos de negocio."
  type        = string
  default     = "/"
}

variable "cpu" {
  description = "CPU asignada a cada tarea Fargate, expresada en unidades de 1024 por vCPU."
  type        = number
  default     = 512
}

variable "memory" {
  description = "Memoria en MiB asignada a cada tarea Fargate."
  type        = number
  default     = 1024
}

variable "desired_count" {
  description = "Cantidad de tareas activas del servicio. Dos tareas permiten mantener disponibilidad durante despliegues y fallos de una zona."
  type        = number
  default     = 2
}

variable "vpc_id" {
  description = "VPC de red para el balanceador, los grupos de seguridad y las tareas. Si es null se consulta la VPC predeterminada."
  type        = string
  default     = null
}

variable "subnet_ids" {
  description = "Subredes del servicio. Si la lista esta vacia se descubren las subredes de la VPC seleccionada; para produccion se recomienda declararlas explicitamente."
  type        = list(string)
  default     = []
}

variable "assign_public_ip" {
  description = "Indica si Fargate asigna una IP publica a cada tarea. En subredes privadas debe desactivarse y proporcionar salida NAT para ECR, logs y DynamoDB."
  type        = bool
  default     = true
}

variable "allowed_ingress_cidr_blocks" {
  description = "Origenes CIDR permitidos hacia el listener HTTP. Restringir este valor reduce la exposicion publica del servicio."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "enable_deletion_protection" {
  description = "Protege el balanceador contra eliminaciones accidentales. Se recomienda activarlo en produccion junto con la proteccion de DynamoDB."
  type        = bool
  default     = true
}

variable "log_retention_in_days" {
  description = "Retencion del grupo de logs de CloudWatch asociado al contenedor."
  type        = number
  default     = 30
}

variable "enable_container_insights" {
  description = "Habilita metricas de infraestructura del cluster ECS sin agregar payloads de ordenes a logs o metricas."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Umbral de CPU promedio del servicio ECS para generar una alarma operativa."
  type        = number
  default     = 80
}

variable "alarm_actions" {
  description = "Lista de ARNs notificados cuando se activan las alarmas de CPU o destinos no saludables."
  type        = list(string)
  default     = []
}

variable "tags" {
  description = "Etiquetas adicionales aplicadas de forma consistente a la tabla, el servicio, los logs, las alarmas y los roles."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/service/main.tf ===
data "aws_caller_identity" "current" {}

data "aws_vpc" "default" {
  count   = var.vpc_id == null ? 1 : 0
  default = true
}

data "aws_subnets" "selected" {
  count = length(var.subnet_ids) == 0 ? 1 : 0

  filter {
    name   = "vpc-id"
    values = [local.vpc_id]
  }
}

data "aws_iam_policy_document" "ecs_tasks_assume_role" {
  statement {
    sid     = "EcsTasksAssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["ecs-tasks.amazonaws.com"]
    }
  }
}

data "aws_iam_policy_document" "task_dynamodb" {
  statement {
    sid    = "OrdersTableItemAccess"
    effect = "Allow"
    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem",
      "dynamodb:BatchGetItem",
      "dynamodb:BatchWriteItem",
      "dynamodb:ConditionCheckItem"
    ]
    resources = [local.table_arn]
  }

  statement {
    sid       = "OrdersTableQueryAccess"
    effect    = "Allow"
    actions   = ["dynamodb:Query"]
    resources = [local.table_arn, local.table_index_arn]
  }
}

locals {
  resource_name = "${var.project_name}-${var.environment}"
  vpc_id        = var.vpc_id != null ? var.vpc_id : data.aws_vpc.default[0].id
  subnet_ids    = length(var.subnet_ids) > 0 ? var.subnet_ids : data.aws_subnets.selected[0].ids
  table_arn     = var.table_arn != null ? var.table_arn : "arn:aws:dynamodb:${var.aws_region}:${data.aws_caller_identity.current.account_id}:table/${var.table_name}"
  table_index_arn = "${local.table_arn}/index/${var.gsi_name}"
  container_name  = "orders-api"

  tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Component   = "orders-service"
    },
    var.tags
  )

  base_environment = [
    {
      name  = "AWS_REGION"
      value = var.aws_region
    },
    {
      name  = "DYNAMODB_TABLE_NAME"
      value = var.table_name
    },
    {
      name  = "DYNAMODB_GSI_NAME"
      value = var.gsi_name
    },
    {
      name  = "APP_ENVIRONMENT"
      value = var.environment
    },
    {
      name  = "LOG_LEVEL"
      value = "info"
    }
  ]

  endpoint_environment = var.dynamodb_endpoint == null ? [] : [
    {
      name  = "DYNAMODB_ENDPOINT"
      value = var.dynamodb_endpoint
    }
  ]
}

resource "aws_cloudwatch_log_group" "service" {
  name              = "/ecs/${local.resource_name}"
  retention_in_days = var.log_retention_in_days
  tags              = local.tags
}

resource "aws_ecs_cluster" "service" {
  name = local.resource_name

  setting {
    name  = "containerInsights"
    value = var.enable_container_insights ? "enabled" : "disabled"
  }

  tags = local.tags
}

resource "aws_iam_role" "execution" {
  name               = "${local.resource_name}-ecs-execution"
  assume_role_policy = data.aws_iam_policy_document.ecs_tasks_assume_role.json
  tags               = local.tags
}

resource "aws_iam_role_policy_attachment" "execution" {
  role       = aws_iam_role.execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

resource "aws_iam_role" "task" {
  name               = "${local.resource_name}-orders-task"
  assume_role_policy = data.aws_iam_policy_document.ecs_tasks_assume_role.json
  tags               = local.tags
}

resource "aws_iam_role_policy" "task_dynamodb" {
  name   = "${local.resource_name}-dynamodb-access"
  role   = aws_iam_role.task.id
  policy = data.aws_iam_policy_document.task_dynamodb.json
}

resource "aws_security_group" "alb" {
  name        = "${local.resource_name}-alb"
  description = "Permite el trafico HTTP entrante al balanceador de la API de ordenes."
  vpc_id      = local.vpc_id

  ingress {
    description = "HTTP desde los origenes autorizados"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = var.allowed_ingress_cidr_blocks
  }

  egress {
    description = "Salida hacia los destinos del balanceador"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(local.tags, { Name = "${local.resource_name}-alb" })
}

resource "aws_security_group" "service" {
  name        = "${local.resource_name}-service"
  description = "Restringe el trafico del contenedor al balanceador y permite su salida hacia AWS."
  vpc_id      = local.vpc_id

  ingress {
    description     = "Trafico de la aplicacion desde el balanceador"
    from_port       = var.container_port
    to_port         = var.container_port
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
  }

  egress {
    description = "Salida para descargar imagenes y consumir servicios AWS"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(local.tags, { Name = "${local.resource_name}-service" })
}

resource "aws_lb" "service" {
  name                       = substr("${local.resource_name}-alb", 0, 32)
  internal                   = false
  load_balancer_type         = "application"
  security_groups            = [aws_security_group.alb.id]
  subnets                    = local.subnet_ids
  idle_timeout               = 60
  drop_invalid_header_fields = true
  enable_deletion_protection = var.enable_deletion_protection

  tags = local.tags
}

resource "aws_lb_target_group" "service" {
  name                 = substr("${local.resource_name}-tg", 0, 32)
  port                 = var.container_port
  protocol             = "HTTP"
  target_type          = "ip"
  vpc_id               = local.vpc_id
  deregistration_delay = 30

  health_check {
    enabled             = true
    path                = var.health_check_path
    protocol            = "HTTP"
    matcher             = "200-399"
    interval            = 30
    timeout             = 5
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }

  tags = local.tags
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.service.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.service.arn
  }

  tags = local.tags
}

resource "aws_ecs_task_definition" "service" {
  family                   = local.resource_name
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = tostring(var.cpu)
  memory                   = tostring(var.memory)
  execution_role_arn       = aws_iam_role.execution.arn
  task_role_arn            = aws_iam_role.task.arn

  runtime_platform {
    operating_system_family = "LINUX"
    cpu_architecture        = "X86_64"
  }

  container_definitions = jsonencode([
    {
      name      = local.container_name
      image     = var.container_image
      essential = true

      portMappings = [
        {
          containerPort = var.container_port
          hostPort      = var.container_port
          protocol      = "tcp"
          appProtocol   = "http"
        }
      ]

      environment = concat(local.base_environment, local.endpoint_environment)

      logConfiguration = {
        logDriver = "awslogs"
        options = {
          "awslogs-group"         = aws_cloudwatch_log_group.service.name
          "awslogs-region"        = var.aws_region
          "awslogs-stream-prefix" = "orders-api"
        }
      }
    }
  ])

  tags = local.tags
}

resource "aws_ecs_service" "service" {
  name                              = local.resource_name
  cluster                           = aws_ecs_cluster.service.id
  task_definition                   = aws_ecs_task_definition.service.arn
  desired_count                     = var.desired_count
  launch_type                       = "FARGATE"
  platform_version                  = "LATEST"
  health_check_grace_period_seconds = 60
  enable_ecs_managed_tags           = true
  propagate_tags                    = "SERVICE"

  deployment_minimum_healthy_percent = 100
  deployment_maximum_percent         = 200

  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }

  network_configuration {
    subnets          = local.subnet_ids
    security_groups  = [aws_security_group.service.id]
    assign_public_ip = var.assign_public_ip
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.service.arn
    container_name   = local.container_name
    container_port   = var.container_port
  }

  depends_on = [
    aws_lb_listener.http,
    aws_iam_role_policy.task_dynamodb,
    aws_iam_role_policy_attachment.execution
  ]

  tags = local.tags
}

resource "aws_cloudwatch_metric_alarm" "ecs_cpu_high" {
  alarm_name          = "${local.resource_name}-ecs-cpu-high"
  alarm_description   = "La CPU promedio del servicio de ordenes supero el umbral configurado."
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "CPUUtilization"
  namespace           = "AWS/ECS"
  period              = 60
  statistic           = "Average"
  threshold           = var.cpu_alarm_threshold
  treat_missing_data  = "notBreaching"
  alarm_actions       = var.alarm_actions

  dimensions = {
    ClusterName = aws_ecs_cluster.service.name
    ServiceName = aws_ecs_service.service.name
  }

  tags = local.tags
}

resource "aws_cloudwatch_metric_alarm" "alb_unhealthy_hosts" {
  alarm_name          = "${local.resource_name}-unhealthy-targets"
  alarm_description   = "El balanceador detecto destinos no saludables en el servicio de ordenes."
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "UnHealthyHostCount"
  namespace           = "AWS/ApplicationELB"
  period              = 60
  statistic           = "Maximum"
  threshold           = 0
  treat_missing_data  = "notBreaching"
  alarm_actions       = var.alarm_actions

  dimensions = {
    LoadBalancer = aws_lb.service.arn_suffix
    TargetGroup  = aws_lb_target_group.service.arn_suffix
  }

  tags = local.tags
}

// === ARCHIVO: infra/modules/service/outputs.tf ===
# El workload es el servicio ECS. Las salidas individuales y el contrato compuesto
# evitan que los modulos consumidores conozcan la implementacion interna del servicio.
# En el provider AWS el ARN del aws_ecs_service se expone en el atributo "id".

output "service_arn" {
  description = "ARN del servicio ECS Fargate que ejecuta la API de ordenes."
  value       = aws_ecs_service.service.id
}

output "service_name" {
  description = "Nombre del servicio ECS utilizado por las metricas y el tablero de CloudWatch."
  value       = aws_ecs_service.service.name
}

output "service_url" {
  description = "URL HTTP publica del balanceador que expone la API de ordenes."
  value       = "http://${aws_lb.service.dns_name}"
}

output "service_endpoint" {
  description = "Alias del endpoint publico del servicio para consumidores que usan la convencion endpoint."
  value       = "http://${aws_lb.service.dns_name}"
}

output "load_balancer_dns_name" {
  description = "Nombre DNS del Application Load Balancer asociado al servicio."
  value       = aws_lb.service.dns_name
}

output "load_balancer_arn" {
  description = "ARN del Application Load Balancer del servicio."
  value       = aws_lb.service.arn
}

output "load_balancer_arn_suffix" {
  description = "Sufijo del balanceador requerido por las metricas AWS/ApplicationELB de CloudWatch."
  value       = aws_lb.service.arn_suffix
}

output "target_group_arn" {
  description = "ARN del target group que registra las tareas Fargate."
  value       = aws_lb_target_group.service.arn
}

output "target_group_arn_suffix" {
  description = "Sufijo del target group requerido para las metricas de salud y errores del balanceador."
  value       = aws_lb_target_group.service.arn_suffix
}

output "cluster_arn" {
  description = "ARN del cluster ECS donde se ejecuta el workload."
  value       = aws_ecs_cluster.service.arn
}

output "cluster_name" {
  description = "Nombre del cluster ECS requerido como dimension de las metricas del servicio."
  value       = aws_ecs_cluster.service.name
}

output "task_definition_arn" {
  description = "ARN de la definicion de tarea activa del servicio."
  value       = aws_ecs_task_definition.service.arn
}

output "log_group_name" {
  description = "Nombre del grupo de logs de aplicacion configurado en la definicion del contenedor."
  value       = aws_cloudwatch_log_group.service.name
}

output "log_group_arn" {
  description = "ARN del grupo de logs de aplicacion del servicio."
  value       = aws_cloudwatch_log_group.service.arn
}

output "service_security_group_id" {
  description = "Security group asociado a las tareas Fargate."
  value       = aws_security_group.service.id
}

output "alb_security_group_id" {
  description = "Security group asociado al listener HTTP del balanceador."
  value       = aws_security_group.alb.id
}

output "task_role_arn" {
  description = "Rol IAM asumido por la aplicacion para acceder exclusivamente a la tabla y su indice."
  value       = aws_iam_role.task.arn
}

output "execution_role_arn" {
  description = "Rol IAM utilizado por ECS para descargar la imagen y publicar logs."
  value       = aws_iam_role.execution.arn
}

output "service_workload_resource" {
  description = "Contrato compuesto del workload desplegado. Observabilidad lo consume para construir el tablero sin referencias cruzadas entre modulos."
  value = {
    arn                      = aws_ecs_service.service.id
    name                     = aws_ecs_service.service.name
    cluster_arn              = aws_ecs_cluster.service.arn
    cluster_name             = aws_ecs_cluster.service.name
    log_group_name           = aws_cloudwatch_log_group.service.name
    load_balancer_arn_suffix = aws_lb.service.arn_suffix
    target_group_arn_suffix  = aws_lb_target_group.service.arn_suffix
    url                      = "http://${aws_lb.service.dns_name}"
  }
}

// === ARCHIVO: infra/modules/observability/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto propietario de los recursos de observabilidad. Participa en los nombres y en las etiquetas obligatorias."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente observado. Se utiliza para separar tableros, grupos de logs, etiquetas y costos entre despliegues."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "Region en la que se consultan las metricas y los logs del servicio."
  type        = string
  default     = "us-east-1"
}

variable "service_workload_resource" {
  description = "Contrato compuesto publicado por el modulo service. Permite obtener el ARN, nombre, cluster, logs y balanceador sin duplicar recursos ni acoplar los modulos."
  type        = any
  default     = null
}

variable "service_arn" {
  description = "ARN del servicio ECS. Si no se informa, se obtiene del contrato service_workload_resource."
  type        = string
  default     = null
}

variable "service_name" {
  description = "Nombre del servicio ECS usado como dimension de las metricas AWS/ECS."
  type        = string
  default     = null
}

variable "service_url" {
  description = "URL publica de la API que se muestra en el resumen operativo del tablero."
  type        = string
  default     = null
}

variable "cluster_arn" {
  description = "ARN del cluster ECS. Se utiliza para derivar el nombre del cluster cuando no se declara explicitamente."
  type        = string
  default     = null
}

variable "cluster_name" {
  description = "Nombre del cluster ECS usado junto con service_name en las metricas de CloudWatch."
  type        = string
  default     = null
}

variable "load_balancer_dns_name" {
  description = "DNS del balanceador. Permite construir la URL del servicio cuando no se entrega service_url."
  type        = string
  default     = null
}

variable "load_balancer_arn_suffix" {
  description = "Sufijo del balanceador requerido por las dimensiones de las metricas AWS/ApplicationELB."
  type        = string
  default     = null
}

variable "target_group_arn_suffix" {
  description = "Sufijo del target group requerido para las metricas de destinos saludables y errores HTTP."
  type        = string
  default     = null
}

variable "log_group_name" {
  description = "Grupo de logs de aplicacion creado por el modulo service. El tablero lo consulta sin copiar ni modificar sus eventos."
  type        = string
  default     = null
}

variable "observability_log_group_name" {
  description = "Nombre opcional del grupo de logs propio del componente de observabilidad. Por defecto se deriva del grupo de aplicacion con el sufijo /observability."
  type        = string
  default     = null
}

variable "log_retention_in_days" {
  description = "Retencion aplicada al grupo de logs de observabilidad. Debe ser uno de los periodos admitidos por CloudWatch Logs."
  type        = number
  default     = 30

  validation {
    condition     = var.log_retention_in_days > 0
    error_message = "La retencion de logs debe ser un numero positivo de dias."
  }
}

variable "dashboard_name" {
  description = "Nombre opcional del tablero de CloudWatch. Si no se informa, se construye con proyecto y ambiente."
  type        = string
  default     = null
}

variable "enable_dashboard" {
  description = "Permite desactivar el tablero en ambientes donde solo se requiere el grupo de logs."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Umbral de CPU que se dibuja como referencia horizontal en el tablero. No crea una alarma duplicada de la ya administrada por el modulo service."
  type        = number
  default     = 80

  validation {
    condition     = var.cpu_alarm_threshold > 0 && var.cpu_alarm_threshold <= 100
    error_message = "El umbral de CPU debe estar entre 1 y 100."
  }
}

variable "tags" {
  description = "Etiquetas adicionales para el grupo de logs y el tablero. Project, Environment y ManagedBy se agregan siempre desde el modulo."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/observability/main.tf ===
locals {
  name_prefix = "${var.project_name}-${var.environment}"

  workload_arn             = try(var.service_workload_resource.arn, null)
  workload_name            = try(var.service_workload_resource.name, null)
  workload_cluster_arn     = try(var.service_workload_resource.cluster_arn, null)
  workload_cluster_name    = try(var.service_workload_resource.cluster_name, null)
  workload_log_group_name  = try(var.service_workload_resource.log_group_name, null)
  workload_lb_suffix       = try(var.service_workload_resource.load_balancer_arn_suffix, null)
  workload_tg_suffix       = try(var.service_workload_resource.target_group_arn_suffix, null)
  workload_url             = try(var.service_workload_resource.url, null)

  service_arn = coalesce(var.service_arn, local.workload_arn, "")
  service_name = coalesce(
    var.service_name,
    local.workload_name,
    "${local.name_prefix}-service"
  )

  cluster_arn = coalesce(var.cluster_arn, local.workload_cluster_arn, "")
  cluster_name_from_arn = (
    local.cluster_arn != ""
    ? try(split("/", local.cluster_arn)[1], null)
    : null
  )
  cluster_name = coalesce(
    var.cluster_name,
    local.workload_cluster_name,
    local.cluster_name_from_arn,
    "${local.name_prefix}-cluster"
  )

  application_log_group_name = coalesce(
    var.log_group_name,
    local.workload_log_group_name,
    "/aws/ecs/${local.name_prefix}"
  )

  # El modulo service es dueno del log group de aplicacion. Este grupo adicional
  # evita una colision de nombres y mantiene separados los eventos de observabilidad.
  observability_log_group_name = coalesce(
    var.observability_log_group_name,
    "${local.application_log_group_name}/observability"
  )

  load_balancer_arn_suffix = coalesce(
    var.load_balancer_arn_suffix,
    local.workload_lb_suffix,
    ""
  )
  target_group_arn_suffix = coalesce(
    var.target_group_arn_suffix,
    local.workload_tg_suffix,
    ""
  )

  service_url = coalesce(
    var.service_url,
    local.workload_url,
    var.load_balancer_dns_name != null && var.load_balancer_dns_name != ""
      ? "http://${var.load_balancer_dns_name}"
      : null,
    ""
  )

  dashboard_name = coalesce(
    var.dashboard_name,
    "${local.name_prefix}-observability"
  )

  tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
    },
    var.tags
  )

  summary_widget = {
    type   = "text"
    x      = 0
    y      = 0
    width  = 24
    height = 3
    properties = {
      markdown = join("\n", compact([
        "## Observabilidad de ${local.service_name}",
        "",
        "- Ambiente: `${var.environment}`",
        "- Region: `${var.aws_region}`",
        "- Cluster ECS: `${local.cluster_name}`",
        local.service_arn != "" ? "- ARN del servicio: `${local.service_arn}`" : "",
        local.service_url != "" ? "- URL del servicio: ${local.service_url}" : "",
        "- Logs de aplicacion: `${local.application_log_group_name}`"
      ]))
    }
  }

  ecs_widgets = [
    {
      type   = "metric"
      x      = 0
      y      = 3
      width  = 12
      height = 6
      properties = {
        title   = "CPU promedio del servicio ECS"
        region  = var.aws_region
        view    = "timeSeries"
        stacked = false
        period  = 300
        stat    = "Average"
        metrics = [
          [
            "AWS/ECS",
            "CPUUtilization",
            "ClusterName",
            local.cluster_name,
            "ServiceName",
            local.service_name
          ]
        ]
        annotations = {
          horizontal = [
            {
              label = "Umbral de referencia"
              value = var.cpu_alarm_threshold
            }
          ]
        }
      }
    },
    {
      type   = "metric"
      x      = 12
      y      = 3
      width  = 12
      height = 6
      properties = {
        title   = "Memoria promedio del servicio ECS"
        region  = var.aws_region
        view    = "timeSeries"
        stacked = false
        period  = 300
        stat    = "Average"
        metrics = [
          [
            "AWS/ECS",
            "MemoryUtilization",
            "ClusterName",
            local.cluster_name,
            "ServiceName",
            local.service_name
          ]
        ]
      }
    }
  ]

  alb_widgets = local.load_balancer_arn_suffix != "" ? concat(
    [
      {
        type   = "metric"
        x      = 0
        y      = 9
        width  = 12
        height = 6
        properties = {
          title   = "Solicitudes procesadas por el balanceador"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Sum"
          metrics = [
            [
              "AWS/ApplicationELB",
              "RequestCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix
            ]
          ]
        }
      },
      {
        type   = "metric"
        x      = 12
        y      = 9
        width  = 12
        height = 6
        properties = {
          title   = "Latencia promedio de los destinos"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Average"
          metrics = [
            [
              "AWS/ApplicationELB",
              "TargetResponseTime",
              "LoadBalancer",
              local.load_balancer_arn_suffix
            ]
          ]
        }
      }
    ],
    local.target_group_arn_suffix != "" ? [
      {
        type   = "metric"
        x      = 0
        y      = 15
        width  = 12
        height = 6
        properties = {
          title   = "Destinos saludables y no saludables"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Average"
          metrics = [
            [
              "AWS/ApplicationELB",
              "HealthyHostCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix,
              "TargetGroup",
              local.target_group_arn_suffix
            ],
            [
              "AWS/ApplicationELB",
              "UnHealthyHostCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix,
              "TargetGroup",
              local.target_group_arn_suffix
            ]
          ]
        }
      }
    ] : []
  ) : []

  log_widget = {
    type   = "log"
    x      = 0
    y      = 21
    width  = 24
    height = 6
    properties = {
      title  = "Eventos recientes de la aplicacion"
      region = var.aws_region
      view   = "table"
      query  = "SOURCE '${local.application_log_group_name}' | fields @timestamp, @message | sort @timestamp desc | limit 50"
    }
  }

  dashboard_widgets = concat(
    [local.summary_widget],
    local.ecs_widgets,
    local.alb_widgets,
    [local.log_widget]
  )
}

resource "aws_cloudwatch_log_group" "service" {
  name              = local.observability_log_group_name
  retention_in_days = var.log_retention_in_days
  tags              = local.tags
}

resource "aws_cloudwatch_dashboard" "service" {
  count = var.enable_dashboard ? 1 : 0

  dashboard_name = local.dashboard_name
  dashboard_body = jsonencode({
    widgets = local.dashboard_widgets
  })
}

// === ARCHIVO: infra/modules/observability/outputs.tf ===
# Las salidas referencian los recursos reales definidos en main.tf del modulo.
# Los consumidores no reconstruyen nombres ni duplican la convencion interna,
# asi que los cambios internos se propagan sin romper la composicion de ambientes.

output "log_group_name" {
  description = "Nombre fisico del grupo de CloudWatch Logs creado para el servicio. Permite configurar el destino de logs sin acoplar al consumidor con la convencion interna de nombres del modulo."
  value       = aws_cloudwatch_log_group.service.name
}

output "log_group_arn" {
  description = "ARN del grupo de CloudWatch Logs del servicio. Util para politicas IAM y automatizaciones que necesitan referenciar el destino de logs."
  value       = aws_cloudwatch_log_group.service.arn
}

output "dashboard_name" {
  description = "Nombre del tablero de CloudWatch que muestra la salud del servicio, las metricas de ECS, del balanceador y los logs de la aplicacion."
  value       = aws_cloudwatch_dashboard.service[*].dashboard_name
}

output "dashboard_arn" {
  description = "ARN del tablero de CloudWatch creado para observar la salud del servicio. Puede utilizarse en automatizaciones, politicas o documentacion operativa sin exponer credenciales ni datos de las ordenes."
  value       = aws_cloudwatch_dashboard.service[*].dashboard_arn
}

// === ARCHIVO: infra/environments/local/main.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

# El entorno local reutiliza el mismo modulo de DynamoDB que los ambientes AWS,
# pero dirige unicamente las operaciones del proveedor hacia DynamoDB Local.
# La API se ejecuta desde el IDE o mediante el componente infra-local; no se
# crean clusters, balanceadores ni otros recursos que no son necesarios para
# desarrollar y probar el CRUD en una estacion de trabajo.
provider "aws" {
  region = var.aws_region

  access_key = "test"
  secret_key = "test"

  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    dynamodb = var.dynamodb_endpoint
  }
}

locals {
  common_tags = merge(
    var.tags,
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Purpose     = "local-development"
    }
  )
}

module "dynamodb" {
  source = "../../modules/dynamodb"

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = var.table_name
  gsi_name                      = var.gsi_name
  billing_mode                  = "PAY_PER_REQUEST"
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  enable_deletion_protection    = var.enable_deletion_protection
  tags                          = local.common_tags
}

// === ARCHIVO: infra/environments/local/variables.tf ===
variable "project_name" {
  description = "Nombre logico del proyecto. Se utiliza para las etiquetas y para mantener la misma identidad de recursos que en los ambientes desplegados en AWS."
  type        = string
  default     = "orders-api"

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "El nombre del proyecto no puede estar vacio."
  }
}

variable "environment" {
  description = "Nombre del ambiente local. Se fija en local para evitar que una configuracion destinada al desarrollo pueda aplicarse accidentalmente sobre un ambiente compartido."
  type        = string
  default     = "local"

  validation {
    condition     = var.environment == "local"
    error_message = "Esta configuracion solo puede utilizarse con el ambiente local."
  }
}

variable "aws_region" {
  description = "Region que utiliza el proveedor aunque las operaciones se dirijan a DynamoDB Local. Debe coincidir con la region configurada en la API para que el SDK resuelva de forma consistente las credenciales y el endpoint."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre de la tabla de ordenes creada en DynamoDB Local. Se recomienda un nombre distinto al de produccion para evitar confusiones al inspeccionar datos o registros."
  type        = string
  default     = "orders-local"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]+$", var.table_name))
    error_message = "El nombre de la tabla solo admite letras, numeros, punto, guion y guion bajo."
  }
}

variable "gsi_name" {
  description = "Nombre del indice global que permite consultar ordenes por tipo de entidad y fecha de creacion sin ejecutar operaciones Scan."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "dynamodb_endpoint" {
  description = "URL HTTP de DynamoDB Local o de un emulador compatible. Terraform utiliza este endpoint para crear la tabla y el GSI; la aplicacion debe recibir el mismo valor mediante su configuracion local."
  type        = string
  default     = "http://localhost:8000"

  validation {
    condition     = can(regex("^https?://[A-Za-z0-9.-]+(:[0-9]+)?(/.*)?$", var.dynamodb_endpoint))
    error_message = "El endpoint debe ser una URL HTTP o HTTPS valida, por ejemplo http://localhost:8000."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Controla la recuperacion continua de la tabla local. Se mantiene habilitada por defecto para reproducir el comportamiento del ambiente productivo; puede desactivarse si el emulador elegido no implementa esta operacion."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Impide eliminar accidentalmente la tabla mientras la configuracion este aplicada. En local se desactiva por defecto para permitir ciclos rapidos de creacion y destruccion del entorno."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Etiquetas adicionales para los recursos locales. Las etiquetas Project, Environment, ManagedBy y Purpose se agregan siempre desde main.tf para conservar una clasificacion minima."
  type        = map(string)
  default     = {}
}

variable "service_name" {
  description = "Nombre del servicio ECS que ejecuta la aplicación. Se utiliza para nombrar los recursos asociados como el cluster, task definition y load balancer."
  type        = string
  default     = "orders-api-service"

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "El nombre del servicio no puede estar vacío."
  }
}

variable "service_port" {
  description = "Puerto expuesto por el contenedor de la aplicación. Debe coincidir con el puerto configurado en la aplicación para que el tráfico sea correctamente redirigido."
  type        = number
  default     = 8080

  validation {
    condition     = var.service_port > 0 && var.service_port <= 65535
    error_message = "El puerto debe ser un número válido entre 1 y 65535."
  }
}

variable "container_image" {
  description = "Imagen Docker utilizada para desplegar el contenedor de la aplicación. Debe ser accesible desde el entorno donde se ejecuta ECS."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"

  validation {
    condition     = length(trimspace(var.container_image)) > 0
    error_message = "La imagen del contenedor no puede estar vacía."
  }
}

variable "desired_count" {
  description = "Número de instancias del servicio ECS que deben estar en ejecución. En el ambiente local se recomienda mantener un valor bajo para evitar consumo excesivo de recursos."
  type        = number
  default     = 1

  validation {
    condition     = var.desired_count >= 0
    error_message = "El número deseado de instancias no puede ser negativo."
  }
}

// === ARCHIVO: infra/environments/local/outputs.tf ===
# Salidas del entorno local. Estos valores permiten conectar la API de ordenes
# con el emulador de DynamoDB y verificar el despliegue sin inspeccionar la
# consola de AWS ni el estado de Terraform.

output "dynamodb_table_name" {
  description = "Nombre real de la tabla creada en DynamoDB Local. La aplicacion lo recibe como DYNAMODB_TABLE_NAME."
  value       = module.dynamodb.table_name
}

output "dynamodb_table_arn" {
  description = "ARN reportado por el emulador para la tabla de ordenes. Es util para validar la paridad de nombres con el entorno raiz."
  value       = module.dynamodb.table_arn
}

output "dynamodb_endpoint" {
  description = "Endpoint HTTP del emulador local. Solo debe configurarse en desarrollo; en AWS el SDK resuelve el endpoint regional estandar."
  value       = "http://localhost:8000"
}

output "aws_region" {
  description = "Region que la aplicacion utiliza para construir el cliente de DynamoDB, aunque las credenciales sean locales."
  value       = var.aws_region
}

output "service_name" {
  description = "Nombre logico del servicio local. Se usa para identificar el contenedor y los recursos asociados."
  value       = var.service_name
}

output "service_url" {
  description = "URL base para invocar la API en la maquina del desarrollador."
  value       = "http://localhost:${var.service_port}"
}

output "service_port" {
  description = "Puerto publicado por el servicio local para las peticiones HTTP de la API de ordenes."
  value       = var.service_port
}

output "container_image" {
  description = "Imagen que ejecuta el servicio local. Permite confirmar que se esta probando la version esperada del artefacto."
  value       = var.container_image
}

output "desired_count" {
  description = "Cantidad de instancias configurada para el servicio local. En desarrollo normalmente basta con una."
  value       = var.desired_count
}

output "application_environment" {
  description = "Variables de entorno no sensibles que deben entregarse a la API para que apunte a la tabla y al endpoint locales."
  value = {
    AWS_REGION          = var.aws_region
    DYNAMODB_TABLE_NAME = module.dynamodb.table_name
    DYNAMODB_ENDPOINT   = "http://localhost:8000"
    SERVICE_PORT        = tostring(var.service_port)
  }
}

// === ARCHIVO: infra/environments/local/terraform.tfvars.example ===
# Plantilla de valores para el entorno local.
#
# Copia este archivo como terraform.tfvars antes de ejecutar Terraform.
# El archivo terraform.tfvars real queda fuera del control de versiones para
# evitar que cada desarrollador comparta credenciales, rutas o preferencias
# personales. Este ejemplo no contiene secretos: DynamoDB Local acepta
# credenciales ficticias y la aplicacion nunca debe usar claves reales aqui.

# Region que utiliza el SDK para firmar las peticiones contra el emulador.
aws_region = "us-east-1"

# Nombre logico del servicio. Se recomienda incluir el sufijo local para
# distinguir los recursos de desarrollo de los ambientes compartidos.
service_name = "orders-api-local"

# Imagen de la API que se ejecuta en la maquina del desarrollador. Debe
# construirse previamente con el mismo artefacto que se publica en los
# ambientes remotos para conservar la paridad de comportamiento.
container_image = "orders-api:local"

# Puerto HTTP expuesto en localhost para invocar las rutas CRUD de ordenes.
service_port = 8080

# Una sola instancia es suficiente para desarrollo y reduce el consumo de
# recursos. Los ambientes remotos definen su propia capacidad.
desired_count = 1

# Nombre fisico de la tabla en DynamoDB Local. Debe coincidir con el valor
# que recibe la aplicacion mediante la variable DYNAMODB_TABLE_NAME.
dynamodb_table_name = "orders-local"

# Etiquetas comunes para identificar el origen de los recursos y facilitar la
# limpieza del entorno. No agregue aqui tokens, claves ni datos personales.
tags = {
  Project     = "orders-api"
  Environment = "local"
  ManagedBy   = "terraform"
  Owner       = "developer"
}

# Las credenciales de AWS, cuando sean necesarias, se configuran fuera de este
# archivo mediante el perfil del AWS CLI o variables de entorno del proceso.
# Nunca escriba access keys, secret keys ni session tokens en terraform.tfvars.

// === ARCHIVO: infra/README.md ===
# Infraestructura como código: API de órdenes sobre DynamoDB

Este componente define la infraestructura de una API REST de órdenes con
Terraform. La tabla, el servicio de contenedores y la observabilidad se
describen como módulos pequeños y reutilizables; la raíz los compone para los
ambientes remotos y el directorio environments/local mantiene una configuración
separada para desarrollar contra DynamoDB Local.

La infraestructura no contiene la lógica CRUD. Su responsabilidad es entregar
una tabla con el modelo de acceso requerido, ejecutar la imagen de la API con
permisos mínimos, exponer un endpoint HTTP verificable y publicar señales de
operación que no incluyan datos de órdenes.

## Estructura

El árbol siguiente se muestra desde la raíz del componente de infraestructura:

    .
    |-- main.tf                      Composición raíz de los módulos
    |-- variables.tf                 Entradas comunes de los ambientes remotos
    |-- outputs.tf                   Salidas públicas del despliegue raíz
    |-- versions.tf                  Restricciones de Terraform y proveedores
    |-- providers.tf                 Configuración base del proveedor AWS
    |-- modules/
    |   |-- dynamodb/                Tabla de órdenes, GSI y protección de datos
    |   |-- service/                 ECS Fargate, balanceador, IAM, logs y alarmas
    |   |-- observability/           Grupo de logs y tablero de CloudWatch
    |-- environments/
    |   |-- dev/
    |   |   |-- terraform.tfvars     Valores del ambiente de desarrollo remoto
    |   |-- local/
    |       |-- main.tf              Composición para desarrollo local
    |       |-- variables.tf         Entradas reducidas del entorno local
    |       |-- outputs.tf           Tabla, endpoint y variables de la aplicación
    |       |-- terraform.tfvars.example
    |-- README.md

Los archivos de orquestación local con contenedores, como docker-compose.yml y
el contenido de infra-local, se entregan por separado en la raíz del
repositorio. Este componente no los duplica.

## Módulos

### Persistencia: modules/dynamodb

Crea la tabla de órdenes con capacidad bajo demanda mediante PAY_PER_REQUEST,
por lo que no es necesario aprovisionar lectura ni escritura. El cifrado del
lado servidor, la recuperación a un punto en el tiempo y las etiquetas
obligatorias forman parte de la definición base. La protección contra borrado
puede activarse en ambientes compartidos y productivos.

La tabla conserva la clave de la orden y los atributos del dominio: fecha de
creación, estado y detalle del producto. El índice global
entityType-createdAt-index usa entityType como clave de partición y createdAt
como clave de ordenación. Ese índice permite listar órdenes por tipo y rango de
fecha sin ejecutar operaciones Scan.

El módulo publica table_name, table_arn, table_id, gsi_name y gsi_arn. Esos
valores alimentan al servicio y permiten construir políticas IAM sobre ARNs
concretos, incluida la ruta del índice.

### Servicio: modules/service

Ejecuta la imagen de la API en ECS Fargate detrás de un balanceador de carga
HTTP. La definición de tarea recibe por variables de entorno la región, el
nombre de la tabla y, únicamente cuando se configura, el endpoint de DynamoDB.
En un despliegue AWS normal el endpoint queda vacío y el SDK resuelve el
servicio regional sin modificaciones en el código.

El rol de ejecución solo obtiene los permisos necesarios para descargar la
imagen y escribir logs. El rol de tarea es independiente y limita las acciones
de datos a la tabla de órdenes y a su índice: lectura puntual, escritura,
actualización, eliminación y consultas. No se requieren permisos de Scan ni
recursos comodín.

El balanceador comprueba una ruta de salud que no devuelve órdenes ni datos de
clientes. El grupo de logs aplica retención configurable y el clúster puede
publicar Container Insights. Las alarmas de CPU y de destinos no saludables
forman parte de la operación básica. El módulo publica service_arn y
service_url.

### Observabilidad: modules/observability

Centraliza el grupo de logs y el tablero de CloudWatch del servicio. Su
propósito es que la telemetría describa disponibilidad, latencia, errores y
consumo de infraestructura sin registrar payloads, identificadores de clientes
ni el detalle de las órdenes. El módulo publica log_group_name y
dashboard_arn.

## Composición raíz

El archivo main.tf de la raíz compone los módulos con nombres y etiquetas
consistentes. No duplica recursos: recibe las variables de ambiente, las traduce
a entradas de cada módulo y conecta las salidas de persistencia con el servicio
y la observabilidad.

El archivo environments/dev/terraform.tfvars contiene los valores del ambiente
de desarrollo remoto. Los archivos tfvars reales no deben incluir credenciales.
Las credenciales se obtienen del perfil del AWS CLI, de variables de entorno o
del rol de ejecución del pipeline.

Flujo de despliegue remoto, ejecutado desde la raíz del componente:

    terraform init
    terraform fmt -check
    terraform validate
    terraform plan -var-file=environments/dev/terraform.tfvars
    terraform apply -var-file=environments/dev/terraform.tfvars

Después del apply, la salida principal es service_url. Con ella se puede
invocar la API y comprobar la ruta de salud antes de ejercitar las operaciones
CRUD. Para retirar un ambiente de pruebas se usa el mismo archivo de variables:

    terraform destroy -var-file=environments/dev/terraform.tfvars

## Entorno local

El entorno environments/local existe para desarrollar sin depender de una tabla
compartida. Reutiliza la definición de persistencia para crear la tabla y el GSI
en DynamoDB Local, de modo que las claves, los índices y las etiquetas se
parezcan a los de AWS. El endpoint local es http://localhost:8000 y solo se
inyecta en este entorno; nunca debe propagarse a los tfvars remotos.

Antes de aplicar, inicie el emulador y los servicios auxiliares con los
artefactos entregados por infra-local. Luego prepare sus valores personales:

    cd environments/local
    cp terraform.tfvars.example terraform.tfvars
    terraform init
    terraform validate
    terraform plan
    terraform apply

El archivo de ejemplo define región, nombre del servicio, imagen, puerto,
cantidad de instancias, tabla y etiquetas. No contiene secretos. Las claves
ficticias del emulador se configuran en el proceso local y no se versionan.

Las salidas del entorno local incluyen dynamodb_table_name,
dynamodb_table_arn, dynamodb_endpoint, aws_region, service_name, service_url,
service_port, container_image, desired_count y application_environment. La
última entrega un mapa listo para configurar la aplicación:

    AWS_REGION
    DYNAMODB_TABLE_NAME
    DYNAMODB_ENDPOINT
    SERVICE_PORT

Para consultarlas sin leer el estado completo:

    terraform output
    terraform output -json application_environment

Con service_url se invoca la API en localhost. La prueba mínima consiste en
crear una orden, consultarla por su identificador, actualizar su estado,
verificar el conflicto al repetir una creación y confirmar la respuesta de una
orden inexistente. Después se puede destruir el entorno local:

    terraform destroy

## Estado, secretos y seguridad

El estado de Terraform puede contener identificadores y metadatos de la cuenta,
por lo que no debe versionarse. En ambientes compartidos se recomienda un
backend remoto con bloqueo de estado y cifrado. Los archivos terraform.tfvars,
los planes binarios y los directorios .terraform quedan fuera del control de
versiones.

La protección contra borrado de la tabla y del balanceador debe permanecer
activa en producción. Si una eliminación controlada es necesaria, se cambia la
variable de forma explícita, se revisa el plan y se vuelve a activar la
protección. Las claves administradas por AWS son suficientes para la base; una
clave KMS propia solo se configura cuando exista un requisito de gobierno.

## Verificación y diagnóstico

Antes de cada cambio ejecute fmt, validate y plan. Un plan válido debe mostrar
la tabla, el índice, los roles, el servicio y los recursos de observabilidad
sin reemplazos inesperados. Si el servicio no responde, revise en este orden:
estado de las tareas, eventos del balanceador, resultado de la ruta de salud,
logs del contenedor y permisos del rol de tarea.

Si la aplicación no encuentra la tabla, compare DYNAMODB_TABLE_NAME con la
salida dynamodb_table_name y confirme que la región coincide. Si solo falla en
local, compruebe que DYNAMODB_ENDPOINT apunte al emulador y que el proceso
pueda alcanzar el puerto 8000. Si falla una consulta de listado, verifique que
use el GSI y que no dependa de Scan.

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del ambiente de desarrollo. No incluir credenciales ni secretos:
# la autenticación se resuelve mediante el proveedor y la cadena estándar de AWS.
project_name = "orders-api"
environment  = "dev"
aws_region   = "us-east-1"

table_name                  = "orders-dev"
gsi_name                    = "entityType-createdAt-index"
billing_mode                = "PAY_PER_REQUEST"
enable_point_in_time_recovery = true
enable_deletion_protection    = false
kms_key_arn                   = null

container_image  = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
container_port   = 8080
health_check_path = "/"
cpu              = 256
memory           = 512
desired_count    = 1

vpc_id                      = null
subnet_ids                  = []
assign_public_ip            = true
allowed_ingress_cidr_blocks = ["0.0.0.0/0"]

dynamodb_endpoint        = null
log_retention_in_days    = 7
enable_container_insights = false
cpu_alarm_threshold      = 80
alarm_actions            = []

tags = {
  Owner       = "platform-team"
  CostCenter  = "engineering"
  Purpose     = "orders-api-development"
  DataClass   = "non-production"
}

// === ARCHIVO: infra/main.tf ===
# Composición raíz del ambiente desplegado. Los recursos se definen dentro de
# módulos especializados; este archivo únicamente propaga configuración y
# conecta persistencia, servicio y observabilidad sin duplicar recursos.

module "dynamodb" {
  source = "./modules/dynamodb"

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = var.table_name
  gsi_name                      = var.gsi_name
  billing_mode                  = var.billing_mode
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  enable_deletion_protection    = var.enable_deletion_protection
  kms_key_arn                   = var.kms_key_arn
  tags                          = var.tags
}

module "service" {
  source = "./modules/service"

  project_name = var.project_name
  environment  = var.environment
  aws_region   = var.aws_region

  # La identidad y el ARN de la tabla provienen del módulo de persistencia.
  # El servicio puede construir así permisos IAM acotados a esos recursos.
  table_name        = module.dynamodb.table_name
  table_arn         = module.dynamodb.table_arn
  gsi_name          = var.gsi_name
  dynamodb_endpoint = var.dynamodb_endpoint

  container_image   = var.container_image
  container_port    = var.container_port
  health_check_path = var.health_check_path
  cpu               = var.cpu
  memory            = var.memory
  desired_count     = var.desired_count

  vpc_id                     = var.vpc_id
  subnet_ids                 = var.subnet_ids
  assign_public_ip           = var.assign_public_ip
  allowed_ingress_cidr_blocks = var.allowed_ingress_cidr_blocks

  enable_deletion_protection = var.enable_deletion_protection
  log_retention_in_days      = var.log_retention_in_days
  enable_container_insights  = var.enable_container_insights
  cpu_alarm_threshold        = var.cpu_alarm_threshold
  alarm_actions              = var.alarm_actions
  tags                       = var.tags
}

module "observability" {
  source = "./modules/observability"

  project_name = var.project_name
  environment  = var.environment
  aws_region   = var.aws_region

  # Se entrega tanto la descripción agregada del workload como sus
  # identificadores individuales para que el dashboard y las alarmas
  # conserven una única fuente de verdad en el módulo del servicio.
  service_workload_resource  = module.service.service_workload_resource
  service_arn                = module.service.service_arn
  service_name               = module.service.service_name
  service_url                = module.service.service_url
  cluster_arn                = module.service.cluster_arn
  cluster_name               = module.service.cluster_name
  load_balancer_dns_name     = module.service.load_balancer_dns_name
  load_balancer_arn_suffix   = module.service.load_balancer_arn_suffix
  target_group_arn_suffix    = module.service.target_group_arn_suffix
  log_group_name             = module.service.log_group_name
  log_retention_in_days      = var.log_retention_in_days
  cpu_alarm_threshold        = var.cpu_alarm_threshold
  tags                       = var.tags
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas de la composición raíz. Permiten que un pipeline, otro módulo o una
# verificación posterior al despliegue conozca los recursos sin inspeccionar
# el estado interno de Terraform.

output "dynamodb_table_name" {
  description = "Nombre físico de la tabla de órdenes creada por el módulo de persistencia."
  value       = module.dynamodb.table_name
}

output "dynamodb_table_arn" {
  description = "ARN de la tabla de órdenes utilizado por las políticas IAM del servicio."
  value       = module.dynamodb.table_arn
}

output "dynamodb_gsi_name" {
  description = "Nombre del índice que soporta las consultas de listado por tipo de entidad y fecha."
  value       = module.dynamodb.gsi_name
}

output "dynamodb_gsi_arn" {
  description = "ARN del índice secundario global autorizado para operaciones Query."
  value       = module.dynamodb.gsi_arn
}

output "service_arn" {
  description = "ARN del servicio desplegado en ECS."
  value       = module.service.service_arn
}

output "service_name" {
  description = "Nombre del servicio de órdenes dentro del cluster."
  value       = module.service.service_name
}

output "service_url" {
  description = "URL pública del balanceador que expone la API de órdenes."
  value       = module.service.service_url
}

output "service_endpoint" {
  description = "Endpoint de conexión publicado por el módulo del servicio."
  value       = module.service.service_endpoint
}

output "load_balancer_dns_name" {
  description = "Nombre DNS del balanceador de carga asociado al servicio."
  value       = module.service.load_balancer_dns_name
}

output "ecs_cluster_arn" {
  description = "ARN del cluster ECS que ejecuta las tareas de la API."
  value       = module.service.cluster_arn
}

output "ecs_cluster_name" {
  description = "Nombre del cluster ECS utilizado para localizar métricas y tareas."
  value       = module.service.cluster_name
}

output "ecs_task_definition_arn" {
  description = "ARN de la definición de tarea activa que referencia la imagen del contenedor."
  value       = module.service.task_definition_arn
}

output "application_log_group_name" {
  description = "Grupo de CloudWatch donde el contenedor escribe los logs de la aplicación."
  value       = module.service.log_group_name
}

output "observability_log_group_name" {
  description = "Grupo de logs administrado por el módulo de observabilidad."
  value       = module.observability.log_group_name
}

output "observability_dashboard_arn" {
  description = "ARN del dashboard de CloudWatch con las señales operativas del servicio."
  value       = module.observability.dashboard_arn
}

output "task_role_arn" {
  description = "Rol IAM que las tareas asumen para acceder exclusivamente a los recursos autorizados."
  value       = module.service.task_role_arn
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
