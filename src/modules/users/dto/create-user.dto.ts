import { IsUnique } from '@/common/decorators/is-unique.decorator';
import { Role } from '@/modules/roles/schemas/role.schema';
import { IsEmail, IsMongoId, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  @IsUnique({ model: 'User', field: 'email' }, {
    message: 'Email already exists',
  })
  email: string;

//   @IsString()
//   password: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @IsString()
  @IsNotEmpty()
  birthday: Date;

  @IsNumber()
  @IsNotEmpty()
  age: number;

  @IsString()
  avatar: string;

  @IsString()
  exp: string;
  @IsString()
  @IsNotEmpty()
  @IsMongoId()
  role: string;

  @IsString()
  position: string;
  @IsMongoId()
  department?: string;
  @IsMongoId()
  managerId?: string;

  isActive: boolean;
  lastLoginAt?: Date;
  totalDeals?: number;
  totalRevenue?: number;
}
