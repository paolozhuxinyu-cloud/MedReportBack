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
exports.ReportService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const PDFDocument = require("pdfkit");
const file_storage_service_1 = require("../storage/file-storage.service");
const types_1 = require("./types");
const COLLECTION = 'reports';
const PAGE_SIZE = 10;
let ReportService = class ReportService {
    constructor(storage) {
        this.storage = storage;
    }
    active(tenantId) {
        return this.storage
            .readAll(COLLECTION)
            .filter((r) => r.tenantId === tenantId && r.deletedAt === null);
    }
    nextReportNumber(tenantId) {
        const all = this.storage
            .readAll(COLLECTION)
            .filter((r) => r.tenantId === tenantId);
        if (all.length === 0)
            return 1;
        return Math.max(...all.map((r) => r.reportNumber)) + 1;
    }
    create(tenantId, dto) {
        const report = {
            id: (0, uuid_1.v4)(),
            tenantId,
            patientId: dto.patientId || null,
            reportNumber: this.nextReportNumber(tenantId),
            title: dto.title,
            type: dto.type,
            diagnosis: dto.diagnosis || '',
            prescription: dto.prescription || '',
            status: dto.status || types_1.ReportStatus.Draft,
            createdAt: new Date().toISOString(),
            completedAt: null,
            deletedAt: null,
        };
        return this.storage.create(COLLECTION, report);
    }
    findAll(tenantId, page) {
        const all = this.active(tenantId);
        const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
        const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
        return { items, totalPages };
    }
    findOne(tenantId, id) {
        const report = this.storage.findById(COLLECTION, id);
        if (!report || report.tenantId !== tenantId || report.deletedAt !== null) {
            throw new common_1.NotFoundException('Report not found');
        }
        return report;
    }
    findByPatient(tenantId, patientId, page) {
        const all = this.active(tenantId).filter((r) => r.patientId === patientId);
        const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
        const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
        return { items, totalPages };
    }
    getRecent(tenantId) {
        return this.active(tenantId)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);
    }
    getCountsByStatus(tenantId) {
        const all = this.active(tenantId);
        const draft = all.filter((r) => r.status === types_1.ReportStatus.Draft).length;
        const final = all.filter((r) => r.status === types_1.ReportStatus.Final).length;
        return { draft, final, total: all.length };
    }
    update(tenantId, id, dto) {
        this.findOne(tenantId, id);
        const changes = { ...dto };
        if (dto.status === types_1.ReportStatus.Final) {
            changes.completedAt = new Date().toISOString();
        }
        else if (dto.status === types_1.ReportStatus.Draft) {
            changes.completedAt = null;
        }
        return this.storage.update(COLLECTION, id, changes);
    }
    remove(tenantId, id) {
        this.findOne(tenantId, id);
        this.storage.softDelete(COLLECTION, id);
    }
    generatePdf(tenantId, id, res) {
        const report = this.findOne(tenantId, id);
        const doc = new PDFDocument({ margin: 50 });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="report-${report.reportNumber}.pdf"`);
        doc.pipe(res);
        doc.fontSize(20).text('Referto Medico', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Referto #${report.reportNumber}`, { align: 'right' });
        doc.text(`Data: ${new Date(report.createdAt).toLocaleDateString()}`, { align: 'right' });
        doc.moveDown();
        doc.fontSize(14).text(`Titolo: ${report.title}`);
        doc.fontSize(12).text(`Tipo: ${report.type}`);
        doc.text(`Stato: ${report.status}`);
        if (report.completedAt) {
            doc.text(`Completato: ${new Date(report.completedAt).toLocaleDateString()}`);
        }
        doc.moveDown();
        doc.fontSize(13).text('Diagnosi');
        doc.fontSize(11).text(report.diagnosis || 'N/D');
        doc.moveDown();
        doc.fontSize(13).text('Prescrizione');
        doc.fontSize(11).text(report.prescription || 'N/D');
        doc.end();
    }
};
exports.ReportService = ReportService;
exports.ReportService = ReportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [file_storage_service_1.FileStorageService])
], ReportService);
//# sourceMappingURL=report.service.js.map