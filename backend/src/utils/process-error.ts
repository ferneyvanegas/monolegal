export class ProcessError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = 'ProcessError';
    this.statusCode = statusCode;
  }
}
