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