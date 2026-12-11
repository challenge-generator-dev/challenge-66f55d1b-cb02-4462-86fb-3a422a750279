import { ValidationError } from '../errors/ValidationError';

// Identificador de orden con formato "ord_<uuid>".
// La validación vive en el dominio para no depender de la capa de aplicación.
export class OrderId {
  private static readonly PREFIX = 'ord_';
  private static readonly UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  readonly value: string;

  constructor(value: string) {
    if (typeof value !== 'string' || !value.startsWith(OrderId.PREFIX)) {
      throw new ValidationError('Invalid OrderId format');
    }
    const uuidPart = value.substring(OrderId.PREFIX.length);
    if (!OrderId.UUID_PATTERN.test(uuidPart)) {
      throw new ValidationError('Invalid OrderId UUID');
    }
    this.value = value;
  }

  static isWellFormed(value: string): boolean {
    if (typeof value !== 'string' || !value.startsWith(OrderId.PREFIX)) {
      return false;
    }
    return OrderId.UUID_PATTERN.test(value.substring(OrderId.PREFIX.length));
  }

  static fromUuid(uuid: string): OrderId {
    return new OrderId(OrderId.PREFIX + uuid);
  }

  get uuid(): string {
    return this.value.substring(OrderId.PREFIX.length);
  }

  equals(other: OrderId): boolean {
    return other instanceof OrderId && other.value === this.value;
  }

  toString(): string {
    return this.value;
  }
}