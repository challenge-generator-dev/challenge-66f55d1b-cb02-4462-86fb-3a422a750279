import { describe, it, expect, vi } from 'vitest';
import { OrderIdGenerator } from '../application/orders/OrderIdGenerator';
import { RandomUuidSource } from '../application/ports/RandomUuidSource';
import { OrderIdGenerationError } from '../domain/errors/OrderIdGenerationError';

class DeterministicUuidSource implements RandomUuidSource {
    private uuids: string[];
    private index: number;

    constructor(uuids: string[]) {
        this.uuids = uuids;
        this.index = 0;
    }

    generate(): string {
        if (this.index >= this.uuids.length) {
            throw new Error('No more UUIDs available');
        }
        return this.uuids[this.index++];
    }
}

class FailingUuidSource implements RandomUuidSource {
    generate(): string {
        throw new Error('UUID source failed');
    }
}

describe('OrderIdGenerator', () => {
    describe('generate-canonical-id', () => {
        it('should generate an ID with ord_ prefix and valid UUID', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            const result = generator.generate();
            expect(result.value).toBe('ord_550e8400-e29b-41d4-a716-446655440000');
            expect(generator.isValid(result.value)).toBe(true);
        });
    });

    describe('generated-ids-are-unique', () => {
        it('should generate different IDs for consecutive calls', () => {
            const uuidSource = new DeterministicUuidSource([
                '550e8400-e29b-41d4-a716-446655440000',
                '550e8400-e29b-41d4-a716-446655440001'
            ]);
            const generator = new OrderIdGenerator(uuidSource);
            const id1 = generator.generate();
            const id2 = generator.generate();
            expect(id1.value).not.toBe(id2.value);
            expect(generator.isValid(id1.value)).toBe(true);
            expect(generator.isValid(id2.value)).toBe(true);
        });
    });

    describe('invalid-identifiers-rejected', () => {
        it('should reject empty values', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('')).toBe(false);
        });

        it('should reject values without ord_ prefix', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('550e8400-e29b-41d4-a716-446655440000')).toBe(false);
        });

        it('should reject values with invalid UUID', () => {
            const uuidSource = new DeterministicUuidSource(['550e8400-e29b-41d4-a716-446655440000']);
            const generator = new OrderIdGenerator(uuidSource);
            expect(generator.isValid('ord_invalid-uuid')).toBe(false);
        });
    });

    describe('uuid-source-failure-is-explicit', () => {
        it('should propagate OrderIdGenerationError when UUID source fails', () => {
            const uuidSource = new FailingUuidSource();
            const generator = new OrderIdGenerator(uuidSource);
            expect(() => generator.generate()).toThrow(OrderIdGenerationError);
        });
    });
});