import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Lugar } from '../lugares/lugar.entity';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn()
  id: number;

  // 🔹 Usuario que hizo el comentario
  @ManyToOne(() => Usuario, usuario => usuario.comentarios, {
    onDelete: 'CASCADE',
    eager: true, // Se obtiene siempre el usuario junto al comentario
  })
  usuario: Usuario;

  // 🔹 Lugar al que pertenece el comentario
  @ManyToOne(() => Lugar, lugar => lugar.comentarios, {
    onDelete: 'CASCADE',
    eager: false, // Lo dejamos manual para evitar datos innecesarios
  })
  lugar: Lugar;

  // 🔹 Texto del comentario
  @Column({ type: 'text' })
  texto: string;

  // 🔹 Fecha de creación automática (MySQL usa DATETIME)
  @CreateDateColumn({ type: 'datetime' })
  fecha: Date;
}
