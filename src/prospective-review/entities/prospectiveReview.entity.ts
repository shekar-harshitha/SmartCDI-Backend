import { Entity, Column, PrimaryColumn, BeforeInsert, CreateDateColumn } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity()
export class ProspectiveReview {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateID() {
    if (!this.id) {
      this.id = uuid();
    }
  }

  @Column()
  icdCode: string;

  @Column()
  diagnosticStatement: string;

  @Column()
  hccV24: string;

  @Column()
  hccV28: string;

  @Column({nullable: true })
  providerConfirmation: Boolean | null;
  
  @Column({nullable: true })
  providerNotes: string | null;

  @Column({ type: 'text', nullable: true })
  supportDocument: string | null;
  
  @Column()
  patientId: string;

  @Column()
  createdBy: string;

  @Column()
  updatedBy: string;

  @CreateDateColumn()
  createdDate: Date;
}
