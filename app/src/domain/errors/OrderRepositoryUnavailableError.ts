/**
 * Error lanzado cuando el repositorio de órdenes no está disponible
 * o experimenta throttling, impidiendo operaciones de persistencia.
 */
export class OrderRepositoryUnavailableError extends Error {
    constructor(message: string = 'Order repository is currently unavailable') {
        super(message);
        this.name = 'OrderRepositoryUnavailableError';
    }
}