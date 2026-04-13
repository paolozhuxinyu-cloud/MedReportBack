import { ReportType, ReportStatus } from '../types';
export declare class UpdateReportDto {
    title?: string;
    type?: ReportType;
    patientId?: string;
    diagnosis?: string;
    prescription?: string;
    status?: ReportStatus;
}
