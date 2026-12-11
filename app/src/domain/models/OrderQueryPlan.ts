export class OrderQueryPlan {
  readonly limit: number;
  readonly exclusiveStartKey?: Record<string, any>;
  readonly filterExpression?: string;
  readonly expressionAttributeValues?: Record<string, any>;

  constructor(
    limit: number,
    exclusiveStartKey?: Record<string, any>,
    filterExpression?: string,
    expressionAttributeValues?: Record<string, any>
  ) {
    if (typeof limit !== 'number' || limit <= 0) {
      throw new Error('Invalid limit');
    }

    this.limit = limit;
    this.exclusiveStartKey = exclusiveStartKey;
    this.filterExpression = filterExpression;
    this.expressionAttributeValues = expressionAttributeValues;
  }
}