import {
  Entity,
  Column,
  PrimaryColumn,
  BeforeInsert,
  CreateDateColumn,
} from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity()
export class Medication {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateID() {
    if (!this.id) {
      this.id = uuid();
    }
  }

  @Column()
  name: string;

  @Column()
  strength: string;

  @Column()
  route: string;

  @Column()
  frequency: string;

  @Column()
  current: string;

  @Column()
  ammended: string;

  @Column()
  patientId: string;

  @Column()
  createdBy: string;

  @CreateDateColumn()
  createdDate: Date;
}
