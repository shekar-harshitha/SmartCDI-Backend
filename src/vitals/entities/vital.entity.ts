import {
  Entity,
  Column,
  PrimaryColumn,
  BeforeInsert,
  CreateDateColumn,
} from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity()
export class Vital {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateID() {
    if (!this.id) {
      this.id = uuid();
    }
  }

  @Column()
  dos: string;

  @Column()
  //BPM
  hr: number;

  @Column()
  //systolic/diastolic
  bp: string;

  @Column('decimal', { precision: 6, scale: 2 })
  //in meters
  height: number;

  @Column('decimal', { precision: 6, scale: 2 })
  //in kg
  weight: number;

  @Column('decimal', { precision: 8, scale: 4 })
  bmi: number;

  @Column()
  phase: string;

  @Column()
  current: string;

  @Column()
  patientId: string;

  @Column()
  createdBy: string;

  @Column()
  assignedId: string;

  @CreateDateColumn()
  createdDate: Date;
}
