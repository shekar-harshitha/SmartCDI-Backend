import { Entity, Column, PrimaryColumn, BeforeInsert } from 'typeorm';
import { Role } from './role.enum';
import { v4 as uuid } from 'uuid';

@Entity()
export class User {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateID() {
    if (!this.id) {
      this.id = uuid();
    }
  }

  @Column()
  uniqueId: string;

  @Column()
  username: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column({ type: 'enum', enum: Role, default: Role.CDI })
  role: string;
}
