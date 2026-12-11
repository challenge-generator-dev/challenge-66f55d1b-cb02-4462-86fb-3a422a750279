import { ValidationError } from '../errors/ValidationError';

export class OrderQuery {
  readonly limit?: number;
  readonly cursor?: string;
  readonly status?: string;

  constructor(limit?: number, cursor?: string, status?: string) {
    if (limit!== undefined && (typeof limit!== 'number' || limit <= 0)) {
      throw new ValidationError('Invalid limit');
    }
    if (cursor!== undefined && (typeof cursor!== 'string' || cursor.trim() === '')) {
      throw new ValidationError('Invalid cursor');
    }
    if (status!== undefined && (typeof status!== 'string' || status.trim() === '')) {
      throw new ValidationError('Invalid status');
    }

    this.limit = limit;
    this.cursor = cursor;
    this.status = status;
  }
}