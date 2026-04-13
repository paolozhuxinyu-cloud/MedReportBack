import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { FileStorageService } from '../storage/file-storage.service';
import { User } from './entities/user.entity';
import { UserRole } from './types';

const COLLECTION = 'users';

@Injectable()
export class UserService {
  constructor(private readonly storage: FileStorageService) {}

  findByEmail(email: string): User | undefined {
    const users = this.storage.readAll<User>(COLLECTION);
    return users.find((u) => u.email === email);
  }

  findById(id: string): User | undefined {
    return this.storage.findById<User>(COLLECTION, id);
  }

  async createUser(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    role: UserRole = UserRole.Doctor,
  ): Promise<User> {
    const hashed = await bcrypt.hash(password, 10);
    const user: User = {
      id: uuidv4(),
      email,
      password: hashed,
      firstName,
      lastName,
      role,
    };
    return this.storage.create<User>(COLLECTION, user);
  }

  async updateUser(id: string, changes: Partial<User>): Promise<User | undefined> {
    if (changes.password) {
      changes.password = await bcrypt.hash(changes.password, 10);
    }
    return this.storage.update<User>(COLLECTION, id, changes);
  }
}
