import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ComentariosService } from './comentarios.service';
import { CreateComentarioDto } from './DTOs/create-comentario.dto';

@Controller('comentarios')
export class ComentariosController {
  constructor(private readonly comentariosService: ComentariosService) {}

  // ================================
  // 📌 Obtener todos los comentarios
  // ================================
  @Get()
  findAll() {
    return this.comentariosService.findAll();
  }

  // ==========================================
  // 📌 Obtener comentarios por lugar
  //     GET /comentarios/lugar/:lugarId
  // ==========================================
  @Get('lugar/:lugarId')
  findByLugar(@Param('lugarId') lugarId: number) {
    return this.comentariosService.findByLugar(Number(lugarId));
  }

  // ================================
  // 📌 Obtener un comentario por ID
  // ================================
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.comentariosService.findOne(Number(id));
  }

  // ================================
  // 📌 Crear comentario
  // ✔ Compatible con tu frontend
  // ✔ Usa DTO correctamente
  // ================================
  @Post()
  create(@Body() body: any) {
    const dto: CreateComentarioDto = {
      usuarioId: Number(body.usuarioId),
      lugarId: Number(body.lugarId),
      texto: body.texto,
    };

    return this.comentariosService.create(dto);
  }

  // ================================
  // 📌 Actualizar comentario
  // ================================
  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.comentariosService.update(Number(id), data);
  }

  // ================================
  // 📌 Eliminar comentario
  // ================================
  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.comentariosService.delete(Number(id));
  }
}
