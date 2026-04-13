"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileStorageService = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const path = require("path");
let FileStorageService = class FileStorageService {
    constructor() {
        this.dataDir = path.join(process.cwd(), 'data');
    }
    filePath(collection) {
        return path.join(this.dataDir, `${collection}.json`);
    }
    readAll(collection) {
        const file = this.filePath(collection);
        if (!fs.existsSync(file)) {
            fs.writeFileSync(file, '[]', 'utf-8');
            return [];
        }
        const raw = fs.readFileSync(file, 'utf-8');
        return JSON.parse(raw);
    }
    writeAll(collection, items) {
        const file = this.filePath(collection);
        fs.writeFileSync(file, JSON.stringify(items, null, 2), 'utf-8');
    }
    findById(collection, id) {
        const items = this.readAll(collection);
        return items.find((item) => item.id === id);
    }
    create(collection, item) {
        const items = this.readAll(collection);
        items.push(item);
        this.writeAll(collection, items);
        return item;
    }
    update(collection, id, changes) {
        const items = this.readAll(collection);
        const index = items.findIndex((item) => item.id === id);
        if (index === -1)
            return undefined;
        items[index] = { ...items[index], ...changes };
        this.writeAll(collection, items);
        return items[index];
    }
    softDelete(collection, id) {
        return this.update(collection, id, {
            deletedAt: new Date().toISOString(),
        });
    }
};
exports.FileStorageService = FileStorageService;
exports.FileStorageService = FileStorageService = __decorate([
    (0, common_1.Injectable)()
], FileStorageService);
//# sourceMappingURL=file-storage.service.js.map