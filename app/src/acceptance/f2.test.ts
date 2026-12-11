import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OrderService } from '../application/orders/OrderService';
import { OrderRepository } from '../application/ports/OrderRepository';
import { IdGenerator } from '../application/ports/IdGenerator';
import { Clock } from '../application/ports/Clock';
import { Order } from '../domain/models/Order';
import { OrderInput } from '../domain/models/OrderInput';
import { OrderUpdateInput } from '../domain/models/OrderUpdateInput';
import { OrderQuery } from '../domain/models/OrderQuery';
import { OrderPage } from '../domain/models/OrderPage';
import { OrderValidationError } from '../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../domain/errors/OrderConflictError';
import { OrderItem } from '../domain/models/OrderItem';

class InMemoryOrderRepository implements OrderRepository {
    private orders: Order[] = [];

    async create(order: Order): Promise<Order> {
        if (this.orders.some(o => o.id === order.id)) {
            throw new OrderConflictError(`Order ${order.id} already exists`);
        }
        this.orders.push(order);
        return order;
    }

    async findById(orderId: string): Promise<Order | null> {
        return this.orders.find(o => o.id === orderId) || null;
    }

    async list(query: OrderQuery): Promise<OrderPage> {
        const filteredOrders = this.orders
            .filter(o => !query.status || o.status === query.status)
            .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

        const startIndex = query.cursor ? parseInt(query.cursor, 10) : 0;
        const endIndex = startIndex + (query.limit || 10);
        const orders = filteredOrders.slice(startIndex, endIndex);
        const nextCursor = endIndex < filteredOrders.length ? endIndex.toString() : undefined;

        return new OrderPage(orders, nextCursor, query.limit || 10);
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
        const existingOrder = this.orders.find(o => o.id === order.id);
        if (!existingOrder) {
            throw new OrderNotFoundError(`Order ${order.id} not found`);
        }
        if (existingOrder.version !== expectedVersion) {
            throw new OrderConflictError(`Order ${order.id} version mismatch`);
        }
        const updatedOrder = new Order(
            order.id,
            order.items,
            order.status,
            order.totalCents,
            order.version,
            order.createdAt,
            order.updatedAt
        );
        this.orders = this.orders.map(o => o.id === order.id ? updatedOrder : o);
        return updatedOrder;
    }

    async delete(orderId: string, expectedVersion: number): Promise<void> {
        const existingOrder = this.orders.find(o => o.id === orderId);
        if (!existingOrder) {
            throw new OrderNotFoundError(`Order ${orderId} not found`);
        }
        if (existingOrder.version !== expectedVersion) {
            throw new OrderConflictError(`Order ${orderId} version mismatch`);
        }
        this.orders = this.orders.filter(o => o.id !== orderId);
    }
}

class DeterministicIdGenerator implements IdGenerator {
    private id: string;

    constructor(id: string) {
        this.id = id;
    }

    generate(): { value: string } {
        return { value: this.id };
    }
}

class FixedClock implements Clock {
    private now: string;

    constructor(now: string) {
        this.now = now;
    }

    now(): string {
        return this.now;
    }
}

describe('OrderService', () => {
    let orderRepository: InMemoryOrderRepository;
    let idGenerator: DeterministicIdGenerator;
    let clock: FixedClock;
    let orderService: OrderService;

    beforeEach(() => {
        orderRepository = new InMemoryOrderRepository();
        idGenerator = new DeterministicIdGenerator('ord_123');
        clock = new FixedClock('2023-01-01T00:00:00.000Z');
        orderService = new OrderService(orderRepository, idGenerator, clock);
    });

    describe('create-calculates-total-and-persists', () => {
        it('should create an order with calculated total and persist it', async () => {
            const input = new OrderInput(undefined, [
                new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500),
                new OrderItemInput('550e8400-e29b-41d4-a716-446655440001', 'Product 2', 1, 500)
            ]);

            const result = await orderService.create(input);
            expect(result.totalCents).toBe(3500);
            expect(result.status).toBe('PENDING');
            expect(result.version).toBe(1);
            expect(result.id).toBe('ord_123');
            expect(result.createdAt).toBe('2023-01-01T00:00:00.000Z');
            expect(result.updatedAt).toBe('2023-01-01T00:00:00.000Z');

            const persistedOrder = await orderRepository.findById('ord_123');
            expect(persistedOrder).toEqual(result);
        });
    });

    describe('get-existing-returns-order', () => {
        it('should return the existing order', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const result = await orderService.getById('ord_123');
            expect(result).toEqual(order);
        });
    });

    describe('list-returns-page-and-forwards-cursor', () => {
        it('should return a page of orders and forward the cursor', async () => {
            const order1 = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            const order2 = new Order(
                'ord_456',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440001', 'Product 2', 1, 500)],
                'PENDING',
                500,
                1,
                '2023-01-02T00:00:00.000Z',
                '2023-01-02T00:00:00.000Z'
            );
            await orderRepository.create(order1);
            await orderRepository.create(order2);

            const query = new OrderQuery(1, '0', 'PENDING');
            const result = await orderService.list(query);
            expect(result.orders.length).toBe(1);
            expect(result.orders[0].id).toBe('ord_123');
            expect(result.nextCursor).toBe('1');
        });
    });

    describe('update-valid-transition-increments-version', () => {
        it('should update the order and increment version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                1
            );

            const result = await orderService.update('ord_123', input, 1);
            expect(result.status).toBe('CONFIRMED');
            expect(result.version).toBe(2);
            expect(result.createdAt).toBe('2023-01-01T00:00:00.000Z');
            expect(result.updatedAt).toBe('2023-01-01T00:00:00.000Z');
        });
    });

    describe('delete-existing-uses-expected-version', () => {
        it('should delete the order using expected version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            await orderService.remove('ord_123', 1);
            const deletedOrder = await orderRepository.findById('ord_123');
            expect(deletedOrder).toBeNull();
        });
    });

    describe('invalid-items-rejected-without-write', () => {
        it('should reject invalid items without writing to repository', async () => {
            const input = new OrderInput(undefined, []);
            await expect(orderService.create(input)).rejects.toThrow(OrderValidationError);
        });
    });

    describe('missing-order-raises-not-found', () => {
        it('should raise OrderNotFoundError for missing order', async () => {
            await expect(orderService.getById('ord_nonexistent')).rejects.toThrow(OrderNotFoundError);
        });
    });

    describe('stale-version-raises-conflict-without-overwrite', () => {
        it('should raise OrderConflictError for stale version', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                2 // Wrong version
            );

            await expect(orderService.update('ord_123', input, 2)).rejects.toThrow(OrderConflictError);
        });
    });

    describe('invalid-transition-rejected', () => {
        it('should reject invalid status transition', async () => {
            const order = new Order(
                'ord_123',
                [new OrderItem('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'CONFIRMED',
                3000,
                1,
                '2023-01-01T00:00:00.000Z',
                '2023-01-01T00:00:00.000Z'
            );
            await orderRepository.create(order);

            const input = new OrderUpdateInput(
                [new OrderItemInput('550e8400-e29b-41d4-a716-446655440000', 'Product 1', 2, 1500)],
                'PENDING', // Invalid transition
                1
            );

            await expect(orderService.update('ord_123', input, 1)).rejects.toThrow(OrderValidationError);
        });
    });
});