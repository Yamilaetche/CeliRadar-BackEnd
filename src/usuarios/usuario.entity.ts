import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany
} from 'typeorm';

import { Favorito } from '../favoritos/favorito.entity';
import { Comentario } from '../comentarios/comentario.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'tinyint', default: 0 })
  es_suscriptor: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_registro: Date;

  // 🔹 Relación con FAVORITOS
  @OneToMany(() => Favorito, favorito => favorito.usuario)
  favoritos: Favorito[];

  // 🔹 Relación con COMENTARIOS
  @OneToMany(() => Comentario, comentario => comentario.usuario)
  comentarios: Comentario[];
}
