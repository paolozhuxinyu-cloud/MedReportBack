import { Response } from 'express';
import { ReportService } from './report.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
export declare class ReportController {
    private readonly reportService;
    constructor(reportService: ReportService);
    create(req: any, dto: CreateReportDto): import("./entities/report.entity").Report;
    findAll(req: any, page: string): {
        items: import("./entities/report.entity").Report[];
        totalPages: number;
    };
    findByPatient(req: any, patientId: string, page: string): {
        items: import("./entities/report.entity").Report[];
        totalPages: number;
    };
    getRecent(req: any): import("./entities/report.entity").Report[];
    getCounts(req: any): {
        draft: number;
        final: number;
        total: number;
    };
    getPdf(req: any, id: string, res: Response): void;
    findOne(req: any, id: string): import("./entities/report.entity").Report;
    update(req: any, id: string, dto: UpdateReportDto): import("./entities/report.entity").Report;
    remove(req: any, id: string): {
        success: boolean;
    };
}
