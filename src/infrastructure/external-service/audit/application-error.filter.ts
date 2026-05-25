import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { ApplicationError } from 'src/application/errors/application.error';
import { ErrorRegistry } from 'src/application/errors/registry.error';

@Catch(ApplicationError)
export class ApplicationErrorFilter implements ExceptionFilter {
  catch(exception: ApplicationError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const entry = ErrorRegistry[exception.code];
    const status = entry?.httpStatus ?? HttpStatus.INTERNAL_SERVER_ERROR;

    response.status(status).json({
      statusCode: status,
      error: status === 404 ? 'Not Found' : 'Bad Request',
      message: exception.code,
      metadata: exception.metadata,
    });
  }
}
