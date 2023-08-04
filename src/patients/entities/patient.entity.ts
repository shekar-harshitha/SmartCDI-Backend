import { Entity, Column, PrimaryColumn, BeforeInsert } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Phase } from './patient-phase.enum';

@Entity()
export class Patient {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateID() {
    if (!this.id) {
      this.id = uuid();
    }
  }

  @Column()
  fullname: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  dob: string;

  @Column()
  pcpName: string;

  @Column()
  pcpNpi: string;

  @Column()
  providerName: string;

  @Column()
  AWV: string;

  @Column()
  assignedId: string;
  
  @Column({ type: 'enum', enum: Phase, default: Phase.CDI_PHASE })
  status: string;
}
