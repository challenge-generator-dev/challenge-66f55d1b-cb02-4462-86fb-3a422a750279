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