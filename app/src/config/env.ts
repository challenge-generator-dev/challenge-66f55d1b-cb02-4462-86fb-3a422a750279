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