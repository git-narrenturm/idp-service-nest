import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, IsArray } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @ApiProperty({
    description: 'Email пользователя',
    example: 'sample_email@test.test',
  })
  email: string;

  @IsString()
  @ApiProperty({ description: 'Пароль', example: 'samplePassword123!@#' })
  password: string;

  @IsString()
  @ApiProperty({ description: 'Название роли', example: 'Jane Doe' })
  name: string;

  @IsOptional()
  @ApiProperty({
    name: 'roles',
    required: true,
    description: 'Массив ролей',
    type: Array<String>,
    example: ['user'],
  })
  @IsArray()
  @IsString({ each: true })
  roles?: string[];
}
