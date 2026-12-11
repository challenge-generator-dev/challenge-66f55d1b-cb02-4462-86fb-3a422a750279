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