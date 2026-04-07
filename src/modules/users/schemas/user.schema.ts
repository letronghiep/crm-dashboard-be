import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { Role } from "src/modules/roles/schemas/role.schema";
export type CatDocument = HydratedDocument<User>;
@Schema()

export class User {
    @Prop({required: true, maxLength: 255, minLength: 0})
    name: string
    @Prop({required: true})
    email: string
    @Prop({required: true})
    password: string
    @Prop()
    gender: string
    @Prop()
    birthday: Date
    @Prop()
    phone: string
    @Prop()
    age: number
    @Prop()
    avatar: string
    @Prop()
    exp: string
    @Prop()
    role: Role
    
    @Prop()
    position: string
    @Prop({default: false})
    isActive: boolean
    @Prop()
    lastLoginAt: Date
    @Prop()
    totalDeals: number
    @Prop()
    totalRevenue: number


}
export const UserSchema = SchemaFactory.createForClass(User);