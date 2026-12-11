import { validate as isUUID } from 'uuid';
import { ValidationError } from '../errors/ValidationError';

export class OrderItem {
  readonly productId: string;
  readonly productName: string;
  readonly quantity: number;
  readonly unitPriceCents: number;

  constructor(productId: string, productName: string, quantity: number, unitPriceCents: number) {
    if (!isUUID(productId)) {
      throw new ValidationError('Invalid productId');
    }
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new ValidationError('Invalid productName');
    }
    if (typeof quantity !== 'number' || quantity <= 0) {
      throw new ValidationError('Invalid quantity');
    }
    if (typeof unitPriceCents !== 'number' || unitPriceCents < 0) {
      throw new ValidationError('Invalid unitPriceCents');
    }

    this.productId = productId;
    this.productName = productName;
    this.quantity = quantity;
    this.unitPriceCents = unitPriceCents;
  }

  get totalPriceCents(): number {
    return this.quantity * this.unitPriceCents;
  }
}