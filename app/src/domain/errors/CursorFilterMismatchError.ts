import { DomainError } from './DomainError';

export class CursorFilterMismatchError extends DomainError {
    constructor() {
        super('El cursor proporcionado no corresponde al filtro u orden actual de la consulta');
        Object.setPrototypeOf(this, CursorFilterMismatchError.prototype);
    }
}