import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "users" }) // Becomes "ibil_users"
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email_address: string; // underscore for two words

  @Column()
  password_hash: string;

  @Column({ nullable: true })
  phone_number: string; // The optional field you requested

  @Column({ default: false })
  is_verified: boolean;

  @Column({ nullable: true })
  verification_token: string;

  @Column({ nullable: true })
  token_expiry: Date; // For the "Link can be expired" scenario
}
