import { FileStorageService } from '../storage/file-storage.service';
import { User } from './entities/user.entity';
import { UserRole } from './types';
export declare class UserService {
    private readonly storage;
    constructor(storage: FileStorageService);
    findByEmail(email: string): User | undefined;
    findById(id: string): User | undefined;
    createUser(email: string, password: string, firstName: string, lastName: string, role?: UserRole): Promise<User>;
    updateUser(id: string, changes: Partial<User>): Promise<User | undefined>;
}
