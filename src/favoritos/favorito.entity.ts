import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Lugar } from '../lugares/lugar.entity';

@Entity('favoritos')
export class Favorito {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, usuario => usuario.favoritos, { 
    onDelete: 'CASCADE',
    eager: true
  })
  usuario: Usuario;

  @ManyToOne(() => Lugar, lugar => lugar.favoritos, { 
    onDelete: 'CASCADE',
    eager: true
  })
  lugar: Lugar;

  @CreateDateColumn()
  fecha_guardado: Date;
}

