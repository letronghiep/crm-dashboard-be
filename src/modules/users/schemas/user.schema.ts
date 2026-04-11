import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Role } from 'src/modules/roles/schemas/role.schema';
export type CatDocument = HydratedDocument<User>;
@Schema()
export class User {
  @Prop({ required: true, maxLength: 255, minLength: 0 })
  name: string;
  @Prop({ required: true })
  email: string;
  @Prop({ required: true, default: 'hashed_password' })
  password: string;
  @Prop()
  gender: string;
  @Prop()
  birthday: Date;
  @Prop()
  phone: string;
  @Prop()
  age: number;
  @Prop()
  avatar: string;
  @Prop()
  exp: string;
  @Prop({ type: Types.ObjectId, ref: Role.name, required: true })
  role: Types.ObjectId | Role;
  @Prop({ type: Types.ObjectId, ref: 'Company' })
  department: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'User' })
  managerId: Types.ObjectId;
  @Prop()
  position: string;
  @Prop({ default: false })
  isActive: boolean;
  @Prop()
  lastLoginAt?: Date;
  @Prop()
  totalDeals?: number;
  @Prop()
  totalRevenue?: number;
}
export const UserSchema = SchemaFactory.createForClass(User);
