import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument, TodoStatus } from './schemas/todo.schema';
import { CreateTodoDto } from './dto/create-todo.dto';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const createdTodo = new this.todoModel(createTodoDto);
    return createdTodo.save();
  }

  async findAll(query: { status?: TodoStatus; sortBy?: string }): Promise<Todo[]> {
    const { status, sortBy } = query;
    const filter: any = {};
    
    if (status) {
      filter.status = status;
    }

    let sortOptions: any = {};
    if (sortBy) {
      // Tri par titre (nom) ou par date
      if (sortBy === 'title') {
        sortOptions.title = 1; // Tri alphabétique
      } else if (sortBy === 'createdAt') {
        sortOptions.createdAt = -1; // Plus récent d'abord
      }
    } else {
      sortOptions = { createdAt: -1 }; // Par défaut, tri par date décroissante
    }

    return this.todoModel.find(filter).sort(sortOptions).exec();
  }

  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) {
      throw new NotFoundException(`Todo avec l'ID "${id}" non trouvé`);
    }
    return todo;
  }

  async update(id: string, updateTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = await this.todoModel
      .findByIdAndUpdate(id, updateTodoDto, { new: true })
      .exec();
    
    if (!todo) {
      throw new NotFoundException(`Todo avec l'ID "${id}" non trouvé`);
    }
    return todo;
  }

  async delete(id: string): Promise<Todo> {
    const todo = await this.todoModel.findByIdAndDelete(id).exec();
    
    if (!todo) {
      throw new NotFoundException(`Todo avec l'ID "${id}" non trouvé`);
    }
    return todo;
  }

  async updateStatus(id: string, status: TodoStatus): Promise<Todo> {
    const todo = await this.todoModel
      .findByIdAndUpdate(id, { status }, { new: true })
      .exec();
    
    if (!todo) {
      throw new NotFoundException(`Todo avec l'ID "${id}" non trouvé`);
    }
    return todo;
  }

  async getStats(): Promise<{ total: number; completed: number; pending: number }> {
    const total = await this.todoModel.countDocuments();
    const completed = await this.todoModel.countDocuments({ status: TodoStatus.COMPLETED });
    const pending = await this.todoModel.countDocuments({ status: TodoStatus.PENDING });
    return { total, completed, pending };
  }
}