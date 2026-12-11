/**
 * Error lanzado cuando los parámetros de paginación están fuera
 * del rango permitido (ej: límite negativo o excesivo).
 */
export class InvalidPaginationError extends Error {
    constructor(message: string = 'Invalid pagination parameters') {
        super(message);
        this.name = 'InvalidPaginationError';
    }
}