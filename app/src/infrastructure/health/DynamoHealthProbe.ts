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