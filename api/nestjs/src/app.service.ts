import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fornecedor } from './entities/suppliers.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Fornecedor)
    private repo: Repository<Fornecedor>,
  ) {}

  findAll(): Promise<Fornecedor[]> {
    return this.repo.find();
  }

  findOne(id: number): Promise<Fornecedor> {
    return this.repo.findOne({ where: { id } });
  }

  create(data: Partial<Fornecedor>): Promise<Fornecedor> {
    const fornecedor = this.repo.create(data);
    return this.repo.save(fornecedor);
  }

  async update(id: number, data: Partial<Fornecedor>): Promise<Fornecedor> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
