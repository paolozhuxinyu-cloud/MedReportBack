import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getUserInfo(req: any): {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("./types").UserRole;
    };
    updateUser(req: any, dto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("./types").UserRole;
    }>;
}
