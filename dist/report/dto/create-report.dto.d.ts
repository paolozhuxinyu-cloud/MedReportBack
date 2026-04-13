import { ReportType, ReportStatus } from '../types';
export declare class CreateReportDto {
    title: string;
    type: ReportType;
    patientId?: string;
    diagnosis?: string;
    prescription?: string;
    status?: ReportStatus;
}
