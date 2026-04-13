import { Response } from 'express';
import { FileStorageService } from '../storage/file-storage.service';
import { Report } from './entities/report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
export declare class ReportService {
    private readonly storage;
    constructor(storage: FileStorageService);
    private active;
    private nextReportNumber;
    create(tenantId: string, dto: CreateReportDto): Report;
    findAll(tenantId: string, page: number): {
        items: Report[];
        totalPages: number;
    };
    findOne(tenantId: string, id: string): Report;
    findByPatient(tenantId: string, patientId: string, page: number): {
        items: Report[];
        totalPages: number;
    };
    getRecent(tenantId: string): Report[];
    getCountsByStatus(tenantId: string): {
        draft: number;
        final: number;
        total: number;
    };
    update(tenantId: string, id: string, dto: UpdateReportDto): Report;
    remove(tenantId: string, id: string): void;
    generatePdf(tenantId: string, id: string, res: Response): void;
}
