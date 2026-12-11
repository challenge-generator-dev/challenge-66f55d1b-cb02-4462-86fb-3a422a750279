export class OrderConflictError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'OrderConflictError';
    }
}