// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RandomUuidSource } from '../ports/RandomUuidSource';
import { OrderId } from '../../domain/models/OrderId';
import { OrderIdGenerationError } from '../../domain/errors/OrderIdGenerationError';
import { validate as isUUID } from 'uuid';

export class OrderIdGenerator {
    private readonly uuidSource: RandomUuidSource;

    constructor(uuidSource: RandomUuidSource) {
        this.uuidSource = uuidSource;
    }

    generate(): OrderId {
      throw new Error('TODO(reto): generate');
    }

    isValid(value: string): boolean {
      throw new Error('TODO(reto): isValid');
    }
}