export class RegisterDto {
  email: string;
  password: string;
  // phone_number is intentionally included per spec
  phone_number?: string;
}
