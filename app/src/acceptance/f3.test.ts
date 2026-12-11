import { describe, it, expect, beforeEach } from 'vitest';
import { OrderQueryPlanner } from '../../src/application/orders/OrderQueryPlanner';
import { OrderQuery } from '../../src/domain/models/OrderQuery';
import { InvalidPaginationError } from '../../src/domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../src/domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../src/domain/errors/CursorFilterMismatchError';

class DeterministicCursorCodec implements CursorCodec {
    private readonly payloads: Record<string, any>;

    constructor(payloads: Record<string, any> = {}) {
        this.payloads = payloads;
    }

    encode(payload: any): string {
        return Buffer.from(JSON.stringify(payload)).toString('base64');
    }

    decode(cursor: string): any {
        const payload = JSON.parse(Buffer.from(cursor, 'base64').toString('utf-8'));
        if (this.payloads[cursor] !== undefined) {
            return this.payloads[cursor];
        }
        return payload;
    }
}

describe('OrderQueryPlanner', () => {
    let planner: OrderQueryPlanner;
    let cursorCodec: DeterministicCursorCodec;

    beforeEach(() => {
        cursorCodec = new DeterministicCursorCodec();
        planner = new OrderQueryPlanner(cursorCodec, {
            defaultLimit: 20,
            maxLimit: 100
        });
    });

    describe('default-plan-is-bounded-query', () => {
        it('should produce a query plan with default limit and no cursor', () => {
            const query = new OrderQuery();
            const plan = planner.planList(query);

            expect(plan.limit).toBe(20);
            expect(plan.exclusiveStartKey).toBeUndefined();
            expect(plan.indexName).toBe('entityType-createdAt-index');
            expect(plan.keyConditionExpression).toBe('entityType = :entityType');
            expect(plan.expressionAttributeValues[':entityType']).toBe('Order');
            expect(plan.filterExpression).toBeUndefined();
            expect(plan.scanIndexForward).toBe(false);
        });
    });

    describe('valid-cursor-round-trip', () => {
        it('should decode cursor and use exclusiveStartKey', () => {
            const cursorPayload = {
                exclusiveStartKey: { orderId: 'test-order', createdAt: '2023-01-01T00:00:00.000Z' },
                filterHash: 'no-filter'
            };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor);
            const plan = planner.planList(query);

            expect(plan.exclusiveStartKey).toEqual(cursorPayload.exclusiveStartKey);
            expect(plan.filterExpression).toBeUndefined();
        });
    });

    describe('oversized-limit-is-capped', () => {
        it('should cap limit to maxLimit', () => {
            const query = new OrderQuery(500);
            const plan = planner.planList(query);

            expect(plan.limit).toBe(100);
        });
    });

    describe('invalid-limit-rejected', () => {
        it('should throw InvalidPaginationError for non-positive limits', () => {
            const query = new OrderQuery(0);
            expect(() => planner.planList(query)).toThrow(InvalidPaginationError);
        });

        it('should throw InvalidPaginationError for fractional limits', () => {
            const query = new OrderQuery(10.5);
            expect(() => planner.planList(query)).toThrow(InvalidPaginationError);
        });
    });

    describe('malformed-or-tampered-cursor-rejected', () => {
        it('should throw InvalidOrderCursorError for malformed cursor', () => {
            const query = new OrderQuery(undefined, 'invalid-cursor');
            expect(() => planner.planList(query)).toThrow(InvalidOrderCursorError);
        });

        it('should throw InvalidOrderCursorError for cursor with missing fields', () => {
            const cursorPayload = { exclusiveStartKey: {} };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor);
            expect(() => planner.planList(query)).toThrow(InvalidOrderCursorError);
        });
    });

    describe('cursor-from-different-filter-rejected', () => {
        it('should throw CursorFilterMismatchError when cursor filter does not match', () => {
            const cursorPayload = {
                exclusiveStartKey: { orderId: 'test-order', createdAt: '2023-01-01T00:00:00.000Z' },
                filterHash: 'status:PENDING'
            };
            const cursor = cursorCodec.encode(cursorPayload);

            const query = new OrderQuery(undefined, cursor, 'COMPLETED');
            expect(() => planner.planList(query)).toThrow(CursorFilterMismatchError);
        });
    });
});