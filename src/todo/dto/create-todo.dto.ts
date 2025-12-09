import { IsEnum, IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { TodoStatus } from '../schemas/todo.schema';

export class CreateTodoDto {
  @IsNotEmpty({ message: 'Le titre est obligatoire' })
  @IsString({ message: 'Le titre doit être une chaîne de caractères' })
  title: string;

  @IsOptional()
  @IsString({ message: 'La description doit être une chaîne de caractères' })
  description?: string;

  @IsOptional()
  @IsEnum(TodoStatus, { message: 'Le statut doit être valide' })
  status?: TodoStatus;
}