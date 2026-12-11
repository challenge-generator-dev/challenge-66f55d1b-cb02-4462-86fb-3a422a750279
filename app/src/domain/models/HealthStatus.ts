export class HealthStatus {
  readonly status: string;
  readonly checkedAt: string;
  readonly detail?: string;

  constructor(status: string, checkedAt: string, detail?: string) {
    if (typeof status !== 'string' || status.trim() === '') {
      throw new Error('Invalid status');
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(checkedAt)) {
      throw new Error('Invalid checkedAt format');
    }
    if (detail !== undefined && (typeof detail !== 'string' || detail.trim() === '')) {
      throw new Error('Invalid detail');
    }

    this.status = status;
    this.checkedAt = checkedAt;
    this.detail = detail;
  }
}