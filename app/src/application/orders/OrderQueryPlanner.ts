// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CursorCodec } from '../ports/CursorCodec';
import { OrderQuery } from '../../domain/models/OrderQuery';
import { OrderQueryPlan } from '../../domain/models/OrderQueryPlan';
import { InvalidPaginationError } from '../../domain/errors/InvalidPaginationError';
import { InvalidOrderCursorError } from '../../domain/errors/InvalidOrderCursorError';
import { CursorFilterMismatchError } from '../../domain/errors/CursorFilterMismatchError';

interface OrderQueryPlannerOptions {
    readonly defaultLimit: number;
    readonly maxLimit: number;
}

interface CursorPayload {
    readonly exclusiveStartKey: Record<string, any>;
    readonly filterHash: string;
}

export class OrderQueryPlanner {
    private readonly cursorCodec: CursorCodec;
    private readonly options: OrderQueryPlannerOptions;

    constructor(cursorCodec: CursorCodec, options: OrderQueryPlannerOptions) {
        this.cursorCodec = cursorCodec;
        this.options = options;
    }

    planList(query: OrderQuery): OrderQueryPlan {
      throw new Error('TODO(reto): planList');
    }

    private normalizeLimit(limit?: number): number {
      throw new Error('TODO(reto): normalizeLimit');
    }

    private decodeAndValidateCursor(cursor?: string, statusFilter?: string): CursorPayload | undefined {
      throw new Error('TODO(reto): decodeAndValidateCursor');
    }

    private computeFilterHash(statusFilter?: string): string {
      throw new Error('TODO(reto): computeFilterHash');
    }
}