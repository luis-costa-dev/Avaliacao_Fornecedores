import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('fornecedores')
export class Fornecedor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  company_name: string;

  @Column({ unique: true })
  cnpj: string;

  @Column()
  contact_name: string;

  @Column()
  contact_email: string;
}
