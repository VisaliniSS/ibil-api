import { Repository } from "typeorm";
import { User } from "../users/entities/user.entity";
export declare class AuthService {
    private userRepo;
    constructor(userRepo: Repository<User>);
    register(data: any): Promise<{
        message: string;
    }>;
}
