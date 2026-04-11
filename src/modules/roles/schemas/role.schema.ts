import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { CallbackWithoutResultAndOptionalError, HydratedDocument } from "mongoose";
export type RoleDocument = HydratedDocument<Role>;
@Schema({timestamps: true})

export class Role {
    @Prop({required: true, maxLength: 255})
    name: string;
    @Prop({maxLength: 255})
    code: string;
    @Prop()
    description: string;
}

export const RoleSchema = SchemaFactory.createForClass(Role);

RoleSchema.pre('save', async function (next) {
    this.code = this.name.toUpperCase().replace(/\s+/g, '_');
})