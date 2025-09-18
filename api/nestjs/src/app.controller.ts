import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { AppService } from './app.service';
import { Fornecedor } from './entities/suppliers.entity';

@Controller('fornecedores')
export class AppController {
  constructor(private readonly service: AppService) {}

  @Get()
  findAll(): Promise<Fornecedor[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Fornecedor> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Fornecedor>): Promise<Fornecedor> {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Fornecedor>): Promise<Fornecedor> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.service.remove(id);
  }
}
