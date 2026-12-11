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