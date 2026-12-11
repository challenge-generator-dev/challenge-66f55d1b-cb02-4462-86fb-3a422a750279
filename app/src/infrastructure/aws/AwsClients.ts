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