import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Imagen } from '../imagenes/imagen.entity';
import { Comentario } from '../comentarios/comentario.entity';
import { Favorito } from '../favoritos/favorito.entity';

@Entity('lugares')
export class Lugar {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column()
  tipo: string;

  @Column({ length: 255 })
  direccion: string;

  @Column('decimal', { precision: 10, scale: 7 })
  lat: number;

  @Column('decimal', { precision: 10, scale: 7 })
  lng: number;

  @Column({ nullable: true })
  imagen: string;

  @Column({ nullable: true })
  categoria_id: number;

  // 🔹 Relación con imágenes
  @OneToMany(() => Imagen, imagen => imagen.lugar)
  imagenes: Imagen[];

  // 🔹 Relación con comentarios
  @OneToMany(() => Comentario, comentario => comentario.lugar)
  comentarios: Comentario[];

  // 🔹 Relación con favoritos
  @OneToMany(() => Favorito, favorito => favorito.lugar)
  favoritos: Favorito[];
}
