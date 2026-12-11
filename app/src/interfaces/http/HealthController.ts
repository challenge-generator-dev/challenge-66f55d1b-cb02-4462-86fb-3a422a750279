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