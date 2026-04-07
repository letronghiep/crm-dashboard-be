import { MyLogger } from '@/core/config/logger/MyLogger';
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { HttpArgumentsHost } from '@nestjs/common/interfaces/features/arguments-host.interface';
import { Response } from 'express';
import { MongoServerError } from 'mongodb';
import { Error as MongooseError } from 'mongoose';
@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  constructor(private logger: MyLogger) {}
  private static handleResponse(response: Response, exception: HttpException | Error): void {
    let responseBody: any = { message: 'Internal server error' };
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    if (exception instanceof HttpException) {
      responseBody = exception.getResponse();
      statusCode = exception.getStatus();
    } else if (exception instanceof MongoServerError) {
      statusCode = HttpStatus.BAD_REQUEST;
      if (exception.code === 11000) {
        responseBody = {
          statusCode,
          message: 'Duplicate key error',
          keyValue: exception.keyValue,
        };
      } else {
        responseBody = {
          statusCode,
          message: exception.message,
        };
      }
    } else if (exception instanceof MongooseError.ValidationError) {
      statusCode = HttpStatus.BAD_REQUEST;
      responseBody = {
        statusCode,
        message: 'Validation error',
        errors: Object.values(exception.errors).map((err) => ({
          field: err.path,
          message: err.message,
        })),
      };
    } else if (exception instanceof MongooseError.CastError) {
      statusCode = HttpStatus.BAD_REQUEST;
      responseBody = {
        statusCode,
        message: `Invalid ${exception.path}: ${exception.value}`,
      };
    } else if (exception instanceof Error) {
      responseBody = {
        statusCode: statusCode,
        message: exception.stack,
      };
    }

    response.status(statusCode).json(responseBody);
  }

  catch(exception: HttpException | Error, host: ArgumentsHost): void {
    const ctx: HttpArgumentsHost = host.switchToHttp();
    const response: Response = ctx.getResponse();

    // Handling error message and logging
    this.handleMessage(exception);

    // Response to client
    AllExceptionFilter.handleResponse(response, exception);
  }

  private handleMessage(exception: HttpException | Error): void {
    let message = 'Internal Server Error';

    if (exception instanceof HttpException) {
      message = JSON.stringify(exception.getResponse());
    } else if (exception instanceof MongoServerError) {
      message = JSON.stringify(exception.message) + '\n' + JSON.stringify(exception.stack);
    } else if (exception instanceof MongooseError.ValidationError) {
      message = JSON.stringify(exception.errors);
    } else if (exception instanceof MongooseError.CastError) {
      message = JSON.stringify(exception.stack);
    }

    this.logger.error(message);
  }
}
