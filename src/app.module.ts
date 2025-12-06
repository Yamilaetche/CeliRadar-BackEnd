import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsuariosModule } from './usuarios/usuarios.module';
import { LugaresModule } from './lugares/lugares.module';
import { ComentariosModule } from './comentarios/comentarios.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'celiradar',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsuariosModule,
    LugaresModule,
    ComentariosModule,   // 👈 **ESTE ES EL QUE FALTABA**
  ],
})
export class AppModule {}
