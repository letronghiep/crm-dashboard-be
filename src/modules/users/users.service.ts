import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model, Types } from 'mongoose';
import { BaseCrudService } from '@/core/base-crud.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService extends BaseCrudService<User> {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {
    super(userModel);
  }
  create(createDto: CreateUserDto): Promise<User> {
    return super.create({
      ...createDto,
      password: 'hashed_password', // Replace with actual hashing logic
      role: new Types.ObjectId(createDto.role),
    });
  }
  search(filter: Partial<User>): Promise<User[]> {
    return super.search(filter);
  }
  update(id: string, updateDto: Partial<CreateUserDto>): Promise<User | null> {
    return super.update(id, updateDto);
  }
  delete(id: string): Promise<void> {
    return super.delete(id);
  }
  findOne(id: string): Promise<User | null> {
    return super.findOne(id);
  }
}
