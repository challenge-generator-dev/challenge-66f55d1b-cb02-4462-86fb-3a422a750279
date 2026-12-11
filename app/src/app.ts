import express, { Express, Request, Response, NextFunction } from 'express';
import { Container } from './config/container';
import { errorHandler } from './interfaces/http/errorHandler';
import { HealthController } from './interfaces/http/HealthController';
import { OrderController } from './interfaces/http/OrderController';

export function createApp(container: Container): Express {
    const app = express();

    // Middleware
    app.use(express.json());

    // Controllers
    const healthController = container.getHealthController();
    const orderController = container.getOrderController();

    // Routes
    app.post('/orders', (req: Request, res: Response, next: NextFunction) =>
        orderController.createOrder(req, res).catch(next)
    );
    app.get('/orders', (req: Request, res: Response, next: NextFunction) =>
        orderController.listOrders(req, res).catch(next)
    );
    app.get('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.getOrderById(req, res).catch(next)
    );
    app.put('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.updateOrder(req, res).catch(next)
    );
    app.delete('/orders/:id', (req: Request, res: Response, next: NextFunction) =>
        orderController.deleteOrder(req, res).catch(next)
    );
    app.get('/health/live', (req: Request, res: Response, next: NextFunction) =>
        healthController.getLiveness(req, res).catch(next)
    );
    app.get('/health/ready', (req: Request, res: Response, next: NextFunction) =>
        healthController.getReadiness(req, res).catch(next)
    );
    app.get('/metrics', (req: Request, res: Response, next: NextFunction) =>
        orderController.getMetrics(req, res).catch(next)
    );

    // Error handling
    app.use(errorHandler);

    return app;
}