"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const uuid_1 = require("uuid");
const file_storage_service_1 = require("../storage/file-storage.service");
const types_1 = require("./types");
const COLLECTION = 'users';
let UserService = class UserService {
    constructor(storage) {
        this.storage = storage;
    }
    findByEmail(email) {
        const users = this.storage.readAll(COLLECTION);
        return users.find((u) => u.email === email);
    }
    findById(id) {
        return this.storage.findById(COLLECTION, id);
    }
    async createUser(email, password, firstName, lastName, role = types_1.UserRole.Doctor) {
        const hashed = await bcrypt.hash(password, 10);
        const user = {
            id: (0, uuid_1.v4)(),
            email,
            password: hashed,
            firstName,
            lastName,
            role,
        };
        return this.storage.create(COLLECTION, user);
    }
    async updateUser(id, changes) {
        if (changes.password) {
            changes.password = await bcrypt.hash(changes.password, 10);
        }
        return this.storage.update(COLLECTION, id, changes);
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [file_storage_service_1.FileStorageService])
], UserService);
//# sourceMappingURL=user.service.js.map