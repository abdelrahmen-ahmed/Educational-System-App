import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class ResponseExceptionFilter implements ExceptionFilter {
  public catch(exception: unknown, host: ArgumentsHost): void {
    if (process.env.NODE_ENV !== 'production') console.error(exception);

    const status: number =
      exception instanceof HttpException ? exception.getStatus() : 500;

    const message: string =
      exception instanceof HttpException
        ? exception.message
        : 'Internal server error';

    host
      .switchToHttp()
      .getResponse<Response>()
      .status(status)
      .json({
        data: null,
        meta: {
          message,
          timestamp: new Date().toISOString(),
        },
      });
  }
}
