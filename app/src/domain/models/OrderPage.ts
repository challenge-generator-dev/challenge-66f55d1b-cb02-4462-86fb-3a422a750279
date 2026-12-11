import { Order } from './Order';

export class OrderPage {
  readonly orders: Order[];
  readonly nextCursor?: string;
  readonly limit: number;

  constructor(orders: Order[], limit: number, nextCursor?: string) {
    if (!Array.isArray(orders) || orders.some(order => !(order instanceof Order))) {
      throw new Error('Invalid orders');
    }
    if (typeof limit !== 'number' || limit <= 0) {
      throw new Error('Invalid limit');
    }
    if (nextCursor !== undefined && (typeof nextCursor !== 'string' || nextCursor.trim() === '')) {
      throw new Error('Invalid nextCursor');
    }

    this.orders = orders;
    this.limit = limit;
    this.nextCursor = nextCursor;
  }
}