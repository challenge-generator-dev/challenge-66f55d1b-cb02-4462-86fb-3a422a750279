import { Request, Response, NextFunction } from 'express';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderRepositoryUnavailableError } from '../../domain/errors/OrderRepositoryUnavailableError';
import { InvalidPaginationError } from '../../domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../domain/errors/CursorFilterMismatchError';
import { OrderIdGenerationError } from '../../domain/errors/OrderIdGenerationError';

// Express no declara `id` en Request: el identificador de petición, si otro middleware lo asigna, se lee de forma segura.
type RequestWithId = Request & { id?: string };

function requestIdOf(req: Request): string | undefined {
    return (req as RequestWithId).id;
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
    console.error(`Error processing request ${req.method} ${req.path}:`, err);

    if (err instanceof OrderValidationError) {
        res.status(400).json({
            code: 'VALIDATION_ERROR',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderNotFoundError) {
        res.status(404).json({
            code: 'NOT_FOUND',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderConflictError) {
        res.status(409).json({
            code: 'CONFLICT',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderRepositoryUnavailableError) {
        res.status(503).json({
            code: 'SERVICE_UNAVAILABLE',
            message: 'Order repository is currently unavailable',
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof InvalidPaginationError) {
        res.status(400).json({
            code: 'INVALID_PAGINATION',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof InvalidOrderCursorError) {
        res.status(400).json({
            code: 'INVALID_CURSOR',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof CursorFilterMismatchError) {
        res.status(400).json({
            code: 'CURSOR_FILTER_MISMATCH',
            message: err.message,
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof OrderIdGenerationError) {
        res.status(500).json({
            code: 'ID_GENERATION_ERROR',
            message: 'Failed to generate order ID',
            requestId: requestIdOf(req)
        });
        return;
    }

    if (err instanceof SyntaxError) {
        res.status(400).json({
            code: 'INVALID_JSON',
            message: 'Invalid JSON payload',
            requestId: requestIdOf(req)
        });
        return;
    }

    res.status(500).json({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
        requestId: requestIdOf(req)
    });
}

export function notFoundHandler(req: Request, res: Response): void {
    res.status(404).json({
        code: 'NOT_FOUND',
        message: `Path ${req.path} not found`,
        requestId: requestIdOf(req)
    });
}