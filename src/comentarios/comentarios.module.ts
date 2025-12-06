import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Comentario } from './comentario.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { Lugar } from '../lugares/lugar.entity';

import { ComentariosService } from './comentarios.service';
import { ComentariosController } from './comentarios.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comentario, Usuario, Lugar]),
  ],
  controllers: [ComentariosController],
  providers: [ComentariosService],
  exports: [ComentariosService],
})
export class ComentariosModule {}
