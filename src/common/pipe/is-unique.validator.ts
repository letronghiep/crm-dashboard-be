import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Model } from 'mongoose';

@ValidatorConstraint({ name: 'IsUnique', async: true })
@Injectable()
export class IsUniqueConstraint implements ValidatorConstraintInterface {
  constructor(private readonly moduleRef: ModuleRef) {}
  private getModel(modelName: string): Model<any> {
    return this.moduleRef.get<Model<any>>(getModelToken(modelName), { strict: false });
  }
  async validate(value: any, args: ValidationArguments) {
    const [options] = args.constraints as [IsUniqueOptions];
    const model = this.getModel(options.model);
    const field = options.field || args.property;
    const ignoreField = options.ignoreField || '_id';
    const query: Record<string, any> = { [field]: value, ...options.extra };
    const object: any = args.object;
    if (object?.[ignoreField]) {
      query[ignoreField] = { $ne: object[ignoreField] };
    }
    const exists = await model.exists(query);
    return !exists;
  }
  defaultMessage(args: ValidationArguments) {
    const [options] = args.constraints as [IsUniqueOptions];
    const field = options.field || args.property;

    return `${field} already exists`;
  }
}

export interface IsUniqueOptions {
  model: string;
  field?: string;
  ignoreField?: string;
  extra?: Record<string, any>;
}
