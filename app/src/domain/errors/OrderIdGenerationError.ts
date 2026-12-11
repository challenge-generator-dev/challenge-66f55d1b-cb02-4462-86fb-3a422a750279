/**
 * Error lanzado cuando falla la generación de un identificador de orden,
 * evitando que se devuelvan identificadores parciales o inválidos.
 */
export class OrderIdGenerationError extends Error {
    constructor(message: string = 'Failed to generate order identifier') {
        super(message);
        this.name = 'OrderIdGenerationError';
    }
}