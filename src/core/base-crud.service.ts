import { InjectModel } from "@nestjs/mongoose";
import { Model, ObjectId } from "mongoose";

export abstract class BaseCrudService<T, CreateDto extends Partial<T> = any> {
    constructor(protected readonly model: Model<T>) {}
    async create(createDto: CreateDto): Promise<T> {
        return this.model.create(createDto);
    }

    async search(filter: Partial<T>): Promise<T[]> {
        return this.model.find(filter).exec();
    }

    async findOne(id: string): Promise<T | null> {
        return this.model.findById(id).exec() as Promise<T | null>;
    }

    async update(id: string, updateDto: Partial<CreateDto>): Promise<T | null> {
        return this.model.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    }
    async delete(id: string): Promise<void> {
        await this.model.findByIdAndDelete(id).exec();
    }
}