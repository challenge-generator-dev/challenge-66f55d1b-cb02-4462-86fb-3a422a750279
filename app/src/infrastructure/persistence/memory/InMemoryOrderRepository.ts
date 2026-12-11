// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../../domain/models/Order';
import { OrderItem } from '../../../domain/models/OrderItem';
import { OrderQuery } from '../../../domain/models/OrderQuery';
import { OrderPage } from '../../../domain/models/OrderPage';
import { OrderRepository } from '../../../application/ports/OrderRepository';
import { OrderNotFoundError } from '../../../domain/errors/OrderNotFoundError';
import { OrderConflictError } from '../../../domain/errors/OrderConflictError';
import { OrderService } from '../../../application/orders/OrderService';
import { DynamoOrderRepository } from '../dynamo/DynamoOrderRepository';

export class InMemoryOrderRepository implements OrderRepository {
    private readonly orderService: OrderService;
    private readonly dynamoOrderRepository: DynamoOrderRepository;

    constructor(orderService: OrderService, dynamoOrderRepository: DynamoOrderRepository) {
        this.orderService = orderService;
        this.dynamoOrderRepository = dynamoOrderRepository;
    }

    async create(order: Order): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    async findById(orderId: string): Promise<Order | null> {
      throw new Error('TODO(reto): findById');
    }

    async list(query: OrderQuery): Promise<OrderPage> {
      throw new Error('TODO(reto): list');
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    async delete(orderId: string, expectedVersion: number): Promise<void> {
        return this.dynamoOrderRepository.delete(orderId, expectedVersion);
    }
}