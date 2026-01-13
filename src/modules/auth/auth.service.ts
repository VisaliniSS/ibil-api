import { Injectable, BadRequestException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../users/entities/user.entity";
import * as bcrypt from "bcrypt";

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async register(data: any) {
    // 1. Check if user exists
    const existing = await this.userRepo.findOne({
      where: { email_address: data.email },
    });
    if (existing) throw new BadRequestException("Email already taken");

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 3. Create the user with a token
    const newUser = this.userRepo.create({
      email_address: data.email,
      password_hash: hashedPassword,
      phone_number: data.phone_number,
      verification_token: "some-unique-uuid-123", // You'd generate a real UUID here
      token_expiry: new Date(Date.now() + 3600000), // Expires in 1 hour
    });

    await this.userRepo.save(newUser);

    // 4. NEXT STEP: Call a function to send the Email Template
    return { message: "Check your email to verify your account" };
  }
}
