/**
 * Error lanzado cuando un cursor de paginación está corrupto,
 * manipulado o pertenece a otra consulta.
 */
export class InvalidOrderCursorError extends Error {
    constructor(message: string = 'Invalid or corrupted order cursor') {
        super(message);
        this.name = 'InvalidOrderCursorError';
    }
}