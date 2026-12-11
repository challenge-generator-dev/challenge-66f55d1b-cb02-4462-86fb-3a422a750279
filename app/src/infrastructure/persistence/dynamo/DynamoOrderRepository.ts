// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBDocumentClient, PutCommand, GetCommand, QueryCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { OrderRepository } from '../../../application/ports/OrderRepository';
import { Order } from '../../../domain/models/Order';
import { OrderQuery } from '../../../domain/models/OrderQuery';
import { OrderPage } from '../../../domain/models/OrderPage';
import { OrderConflictError } from '../../../domain/errors/OrderConflictError';
import { OrderRepositoryUnavailableError } from '../../../domain/errors/OrderRepositoryUnavailableError';
import { OrderItem } from '../../../domain/models/OrderItem';

export class DynamoOrderRepository implements OrderRepository {
    private readonly documentClient: DynamoDBDocumentClient;
    private readonly tableName: string;

    constructor(documentClient: DynamoDBDocumentClient, tableName: string) {
        this.documentClient = documentClient;
        this.tableName = tableName;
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
      throw new Error('TODO(reto): delete');
    }

    private mapItemToOrder(item: any): Order {
      throw new Error('TODO(reto): mapItemToOrder');
    }
}