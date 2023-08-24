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

  @Column({ type: 'date' })
  dos: Date;

  @Column()
  //BPM
  hr: number;

  @Column()
  //systolic/diastolic
  bp: string;

  @Column('decimal', { precision: 6, scale: 2 })
  //in inches
  height: number;

  @Column('decimal', { precision: 6, scale: 2 })
  //in pounds
  weight: number;

  @Column('decimal', { precision: 8, scale: 4 })
  bmi: number;

  @Column()
  current: string;

  @Column()
  patientId: string;

  @Column()
  createdBy: string;

  @CreateDateColumn()
  createdDate: Date;
}
