import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Fornecedor } from './entities/suppliers.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Fornecedor])],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
