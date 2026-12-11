import { Request, Response } from 'express';
import { OrderUseCase } from '../../application/ports/OrderUseCase';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { MetricsReader } from '../../application/ports/MetricsReader';
import { MetricsSnapshot } from '../../domain/models/MetricsSnapshot';

export class OrderController {
    private readonly orderUseCase: OrderUseCase;
    private readonly metricsReader: MetricsReader;

    constructor(orderUseCase: OrderUseCase, metricsReader: MetricsReader) {
        this.orderUseCase = orderUseCase;
        this.metricsReader = metricsReader;
    }

    async createOrder(req: Request, res: Response): Promise<void> {
        try {
            const input = new OrderInput(req.body.orderId, req.body.items);
            const order = await this.orderUseCase.create(input);
            res.status(201).json(order);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async listOrders(req: Request, res: Response): Promise<void> {
        try {
            const query = new OrderQuery(
                req.query.limit ? Number(req.query.limit) : undefined,
                req.query.cursor as string | undefined,
                req.query.status as string | undefined
            );
            const ordersPage = await this.orderUseCase.list(query);
            res.status(200).json(ordersPage);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async getOrderById(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            const order = await this.orderUseCase.getById(orderId);
            if (!order) {
                res.status(404).json({ code: 'NOT_FOUND', message: 'Order not found' });
                return;
            }
            res.status(200).json(order);
        } catch (error) {
            if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async updateOrder(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            const input = new OrderUpdateInput(req.body.items, req.body.status, req.body.version);
            const order = await this.orderUseCase.update(orderId, input, req.body.version);
            res.status(200).json(order);
        } catch (error) {
            if (error instanceof OrderValidationError) {
                res.status(400).json({ code: 'VALIDATION_ERROR', message: error.message });
            } else if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async deleteOrder(req: Request, res: Response): Promise<void> {
        try {
            const orderId = req.params.id;
            await this.orderUseCase.remove(orderId, req.body.version);
            res.status(204).send();
        } catch (error) {
            if (error instanceof OrderNotFoundError) {
                res.status(404).json({ code: 'NOT_FOUND', message: error.message });
            } else if (error instanceof OrderConflictError) {
                res.status(409).json({ code: 'CONFLICT_ERROR', message: error.message });
            } else {
                res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
            }
        }
    }

    async getMetrics(req: Request, res: Response): Promise<void> {
        try {
            const metrics: MetricsSnapshot = await this.metricsReader.getMetrics();
            res.status(200).json(metrics);
        } catch (error) {
            res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
        }
    }
}