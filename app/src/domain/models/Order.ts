import { validate as isUUID } from 'uuid';
import { OrderItem } from './OrderItem';
import { ValidationError } from '../errors/ValidationError';

export class Order {
  readonly id: string;
  readonly items: OrderItem[];
  readonly status: string;
  readonly totalCents: number;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;

  constructor(id: string, items: OrderItem[], status: string, totalCents: number, version: number, createdAt: string, updatedAt: string) {
    if (!isUUID(id)) {
      throw new ValidationError('Invalid orderId');
    }
    if (!Array.isArray(items) || items.some(item => !(item instanceof OrderItem))) {
      throw new ValidationError('Invalid items');
    }
    if (typeof status !== 'string' || status.trim() === '') {
      throw new ValidationError('Invalid status');
    }
    if (typeof totalCents !== 'number' || totalCents < 0) {
      throw new ValidationError('Invalid totalCents');
    }
    if (typeof version !== 'number' || version <= 0) {
      throw new ValidationError('Invalid version');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(createdAt)) {
      throw new ValidationError('Invalid createdAt');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(updatedAt)) {
      throw new ValidationError('Invalid updatedAt');
    }

    this.id = id;
    this.items = items;
    this.status = status;
    this.totalCents = totalCents;
    this.version = version;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  updateStatus(newStatus: string): Order {
    if (typeof newStatus !== 'string' || newStatus.trim() === '') {
      throw new ValidationError('Invalid newStatus');
    }
    return new Order(this.id, this.items, newStatus, this.totalCents, this.version + 1, this.createdAt, new Date().toISOString());
  }
}