import { Order } from '../../domain/models/Order';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';

export interface OrderRepository {
    create(order: Order): Promise<Order>;
    findById(orderId: string): Promise<Order | null>;
    list(query: OrderQuery): Promise<OrderPage>;
    update(order: Order, expectedVersion: number): Promise<Order>;
    delete(orderId: string, expectedVersion: number): Promise<void>;
}