export declare class User {
    id: number;
    email_address: string;
    password_hash: string;
    phone_number: string;
    is_verified: boolean;
    verification_token: string;
    token_expiry: Date;
}
