import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false, // It will reject the token if expired
      secretOrKey: "YOUR_SECRET_KEY", // Must match your .env
    });
  }

  async validate(payload: any) {
    // This returns the user details to the request
    return { email: payload.email, role: payload.role };
  }
}
