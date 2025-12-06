import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comentario } from './comentario.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { Lugar } from '../lugares/lugar.entity';
import { CreateComentarioDto } from './DTOs/create-comentario.dto';

@Injectable()
export class ComentariosService {
  constructor(
    @InjectRepository(Comentario)
    private comentariosRepo: Repository<Comentario>,

    @InjectRepository(Usuario)
    private usuariosRepo: Repository<Usuario>,

    @InjectRepository(Lugar)
    private lugaresRepo: Repository<Lugar>,
  ) {}

  // ============================
  // 📌 Obtener todos los comentarios
  // ============================
  findAll() {
    return this.comentariosRepo.find({
      relations: ['usuario', 'lugar'],
      order: { id: 'DESC' },
    });
  }

  // ============================
  // 📌 Obtener comentarios de un lugar
  // ============================
  findByLugar(lugarId: number) {
    return this.comentariosRepo.find({
      where: { lugar: { id: lugarId } },
      relations: ['usuario', 'lugar'],
      order: { id: 'DESC' },
    });
  }

  // ============================
  // 📌 Obtener un comentario por ID
  // ============================
  findOne(id: number) {
    return this.comentariosRepo.findOne({
      where: { id },
      relations: ['usuario', 'lugar'],
    });
  }

  // ============================
  // 📌 Crear comentario
  // ============================
  async create(dto: CreateComentarioDto) {
    const { usuarioId, lugarId, texto } = dto;

    // Usuario existe?
    const usuario = await this.usuariosRepo.findOne({
      where: { id: usuarioId },
    });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    // Lugar existe?
    const lugar = await this.lugaresRepo.findOne({
      where: { id: lugarId },
    });
    if (!lugar) throw new NotFoundException('Lugar no encontrado');

    const nuevo = this.comentariosRepo.create({
      usuario,
      lugar,
      texto,
      fecha: new Date(),
    });

    return this.comentariosRepo.save(nuevo);
  }

  // ============================
  // 📌 Actualizar comentario
  // ============================
  async update(id: number, data: any) {
    const comentario = await this.comentariosRepo.findOne({ where: { id } });

    if (!comentario) {
      throw new NotFoundException('El comentario no existe');
    }

    Object.assign(comentario, data);
    return this.comentariosRepo.save(comentario);
  }

  // ============================
  // 📌 Eliminar comentario
  // ============================
  async delete(id: number) {
    const comentario = await this.comentariosRepo.findOne({ where: { id } });

    if (!comentario) {
      throw new NotFoundException('El comentario no existe');
    }

    return this.comentariosRepo.remove(comentario);
  }
}
