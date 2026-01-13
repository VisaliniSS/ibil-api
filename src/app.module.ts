import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule } from "@nestjs/config";
import { User } from "./modules/users/entities/user.entity";

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "Visalini@864",
      database: "ibil_db",
      entities: [User],
      synchronize: true, // This creates tables automatically for you
      entityPrefix: "ibil_", // Requirement: This adds "ibil_" to every table
    }),
    TypeOrmModule.forFeature([User]),
  ],
})
export class AppModule {}
