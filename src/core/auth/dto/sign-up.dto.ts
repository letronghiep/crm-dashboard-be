import { IsUnique } from "@/common/decorators/is-unique.decorator";
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, Matches, MaxLength, MinLength } from "class-validator";

export class SignUpDto {
    @ApiProperty({
        description: 'Sign up username',
        example: 'john_doe',
    })
    @MaxLength(255)
    @IsNotEmpty()
    readonly username: string;

    @ApiProperty({
        description: 'Sign up email',
        example: 'cTq0H@example.com',
    })
    @MaxLength(255)
    @IsEmail({}, {
        message: 'Invalid email format',
    })
    @IsNotEmpty()
    @IsUnique({ model: 'User', field: 'email' }, {
        message: 'Email already exists',
    })
    readonly email: string;

    @ApiProperty({
        description: 'Sign up phone number',
        example: '+1234567890',
    })
    @Matches(/^\+?[1-9]\d{1,14}$/, {
        message: 'Invalid phone number format',
    })
    @IsNotEmpty()
    @IsUnique({ model: 'User', field: 'phone' }, {
        message: 'Phone number already exists',
    })
    readonly phoneNumber: string;
    @ApiProperty({
        description: 'Sign up password',
        example: 'password123',
    })
    @MinLength(6, {
        message: 'Password must be at least 6 characters long',
    })
    @MaxLength(20, {
        message: 'Password must be at most 20 characters long',
    })
    @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, {
        message: 'Password must contain at least one letter and one number',
    })
    @IsNotEmpty()
    readonly password: string;

    @ApiProperty({
        description: 'Sign up confirm password',
        example: 'password123',
    })
    @MinLength(6, {
        message: 'Confirm password must be at least 6 characters long',
    })
    @MaxLength(20, {
        message: 'Confirm password must be at most 20 characters long',
    })
    @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, {
        message: 'Confirm password must contain at least one letter and one number',
    })
    @IsNotEmpty()
    readonly confirmPassword: string;
}