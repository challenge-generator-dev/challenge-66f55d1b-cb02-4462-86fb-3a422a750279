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