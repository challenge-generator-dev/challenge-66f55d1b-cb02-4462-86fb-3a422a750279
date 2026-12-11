// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderUseCase } from '../ports/OrderUseCase';
import { OrderRepository } from '../ports/OrderRepository';
import { IdGenerator } from '../ports/IdGenerator';
import { Clock } from '../ports/Clock';
import { Order } from '../../domain/models/Order';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';
import { OrderValidationError } from '../../domain/errors/OrderValidationError';
import { OrderNotFoundError } from '../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../domain/errors/OrderConflictError';
import { OrderItem } from '../../domain/models/OrderItem';

export class OrderService implements OrderUseCase {
    private readonly orderRepository: OrderRepository;
    private readonly idGenerator: IdGenerator;
    private readonly clock: Clock;

    constructor(orderRepository: OrderRepository, idGenerator: IdGenerator, clock: Clock) {
        this.orderRepository = orderRepository;
        this.idGenerator = idGenerator;
        this.clock = clock;
    }

    async create(input: OrderInput): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    async list(query: OrderQuery): Promise<OrderPage> {
      throw new Error('TODO(reto): list');
    }

    async getById(orderId: string): Promise<Order> {
      throw new Error('TODO(reto): getById');
    }

    async update(orderId: string, input: OrderUpdateInput, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    async remove(orderId: string, expectedVersion: number): Promise<void> {
      throw new Error('TODO(reto): remove');
    }

    private isValidStatusTransition(currentStatus: string, newStatus: string): boolean {
      throw new Error('TODO(reto): isValidStatusTransition');
    }
}