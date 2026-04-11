import { IsUniqueConstraint, IsUniqueOptions } from "../pipe/is-unique.validator";
import { registerDecorator, ValidationOptions } from "class-validator";

export function IsUnique(options: IsUniqueOptions, validationOptions?: ValidationOptions) {
    return function (object: any, propertyName: string) {
        registerDecorator({
            name: 'IsUnique',
            target: object.constructor,
            propertyName,
            constraints: [options],
            options: validationOptions,
            validator: IsUniqueConstraint,
        })
    }
}