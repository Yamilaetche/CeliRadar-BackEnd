import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lugar } from './lugar.entity';
import { LugaresService } from './lugares.service';
import { LugaresController } from './lugares.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Lugar])],
  providers: [LugaresService],
  controllers: [LugaresController],
  exports: [LugaresService], // ✅ exportamos solo lo que realmente se usa
})
export class LugaresModule {}
