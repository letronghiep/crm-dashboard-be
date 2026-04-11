import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/CreateRole.dto';
import { Role, RoleSchema } from './schemas/role.schema';
import { filter } from 'rxjs';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}
  @Post()
  async create(@Body() createRoleDto: CreateRoleDto) {
    return this.rolesService.create(createRoleDto);
  }

  @Get()
  async search(@Query() filter: Partial<Role>) {
    return this.rolesService.search(filter);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.rolesService.findOne(id);
  }
}
