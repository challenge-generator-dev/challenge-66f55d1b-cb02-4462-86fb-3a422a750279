import { OrderItemInput } from './OrderItemInput';
import { ValidationError } from '../errors/ValidationError';

// Entrada de actualización de una orden. La versión esperada viaja en `version`
// para que la capa de persistencia pueda detectar escrituras concurrentes.
export class OrderUpdateInput {
  readonly items: OrderItemInput[];
  readonly status?: string;
  readonly version: number;

  constructor(items: OrderItemInput[], status: string | undefined, version: number) {
    if (!Array.isArray(items) || items.some(item => !(item instanceof OrderItemInput))) {
      throw new ValidationError('Invalid items');
    }
    if (status !== undefined && (typeof status !== 'string' || status.trim() === '')) {
      throw new ValidationError('Invalid status');
    }
    if (typeof version !== 'number' || !Number.isInteger(version) || version <= 0) {
      throw new ValidationError('Invalid version');
    }

    this.items = items;
    this.status = status;
    this.version = version;
  }

  hasStatusChange(): boolean {
    return this.status !== undefined;
  }
}