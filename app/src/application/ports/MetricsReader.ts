import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';

export interface MetricsReader {
    getMetrics(): Promise<MetricsSnapshot>;
}