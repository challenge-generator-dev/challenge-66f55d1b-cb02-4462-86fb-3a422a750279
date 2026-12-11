import { Order } from '../../domain/models/Order';
import { OrderInput } from '../../domain/models/OrderInput';
import { OrderUpdateInput } from '../../domain/models/OrderUpdateInput';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderPage } from '../../domain/models/OrderPage';

export interface OrderUseCase {
    create(input: OrderInput): Promise<Order>;
    list(query: OrderQuery): Promise<OrderPage>;
    getById(orderId: string): Promise<Order>;
    update(orderId: string, input: OrderUpdateInput, expectedVersion: number): Promise<Order>;
    remove(orderId: string, expectedVersion: number): Promise<void>;
}