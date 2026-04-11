import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, Matches, MaxLength, MinLength } from "class-validator";

export class SignInDto {
    @ApiProperty({
        description: 'Sign in username or phone number',
        example: 'john_doe',
    })
    @MaxLength(255)
    @IsNotEmpty()
    readonly username: string;

    @ApiProperty({
        description: 'Sign in password',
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
}