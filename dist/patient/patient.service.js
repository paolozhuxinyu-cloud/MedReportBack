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
exports.PatientService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const file_storage_service_1 = require("../storage/file-storage.service");
const COLLECTION = 'patients';
const PAGE_SIZE = 10;
let PatientService = class PatientService {
    constructor(storage) {
        this.storage = storage;
    }
    active(tenantId) {
        return this.storage
            .readAll(COLLECTION)
            .filter((p) => p.tenantId === tenantId && p.deletedAt === null);
    }
    create(tenantId, dto) {
        const patient = {
            id: (0, uuid_1.v4)(),
            tenantId,
            firstName: dto.firstName,
            lastName: dto.lastName,
            fiscalCode: dto.fiscalCode,
            email: dto.email || '',
            phone: dto.phone || '',
            dateOfBirth: dto.dateOfBirth || '',
            gender: dto.gender || '',
            address: dto.address || '',
            deletedAt: null,
        };
        return this.storage.create(COLLECTION, patient);
    }
    findAll(tenantId, page) {
        const all = this.active(tenantId);
        const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
        const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
        return { items, totalPages };
    }
    findOne(tenantId, id) {
        const patient = this.storage.findById(COLLECTION, id);
        if (!patient || patient.tenantId !== tenantId || patient.deletedAt !== null) {
            throw new common_1.NotFoundException('Patient not found');
        }
        return patient;
    }
    search(tenantId, searchTerm) {
        const term = searchTerm.toLowerCase();
        return this.active(tenantId).filter((p) => p.firstName.toLowerCase().includes(term) ||
            p.lastName.toLowerCase().includes(term) ||
            p.email.toLowerCase().includes(term) ||
            p.fiscalCode.toLowerCase().includes(term));
    }
    update(tenantId, id, dto) {
        this.findOne(tenantId, id);
        const updated = this.storage.update(COLLECTION, id, dto);
        return updated;
    }
    remove(tenantId, id) {
        this.findOne(tenantId, id);
        this.storage.softDelete(COLLECTION, id);
    }
};
exports.PatientService = PatientService;
exports.PatientService = PatientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [file_storage_service_1.FileStorageService])
], PatientService);
//# sourceMappingURL=patient.service.js.map