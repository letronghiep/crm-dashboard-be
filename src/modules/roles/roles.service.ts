import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/CreateRole.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Role } from './schemas/role.schema';
import { Model, ObjectId } from 'mongoose';
import { MyLogger } from '@/core/config/logger/MyLogger';
import { timestamp } from 'rxjs';
import { BaseCrudService } from '@/core/base-crud.service';

@Injectable()
export class RolesService extends BaseCrudService<Role> {
  private readonly logger = new MyLogger();

  constructor(@InjectModel(Role.name) private readonly roleModel: Model<Role>) {
    super(roleModel);
  }
  create(createDto: CreateRoleDto): Promise<Role> {
    this.logger.log(`Creating role with data: ${JSON.stringify(createDto.name)}`);
    return super.create(createDto as Role);
  }
  search(filter: Partial<Role>): Promise<Role[]> {
    this.logger.log(`Searching roles with filter: ${JSON.stringify(filter)}`);
    return super.search(filter);
  }
  update(id: string, updateDto: Partial<Role>): Promise<Role | null> {
    this.logger.log(`Updating role with id: ${id} and data: ${JSON.stringify(updateDto.name)}`);
    return super.update(id, updateDto);
  }
  delete(id: string): Promise<void> {
    this.logger.log(`Deleting role with id: ${id}`);
    return super.delete(id);
  }
  findOne(id: string): Promise<Role | null> {
    this.logger.log(`Finding role with id: ${id}`);
    return super.findOne(id);
  }
}
