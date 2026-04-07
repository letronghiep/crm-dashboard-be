import { ValidationError } from '@nestjs/common';
import { ValidationOptions } from 'joi';

export interface ValidationPipeOptions extends ValidationOptions {
  transform?: boolean;
  disableErrorMessage?: boolean;
  exceptionFactory?: (errors: ValidationError[]) => any;
}
