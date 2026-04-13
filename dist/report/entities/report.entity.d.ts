import { ReportType, ReportStatus } from '../types';
export declare class Report {
    id: string;
    tenantId: string;
    patientId: string | null;
    reportNumber: number;
    title: string;
    type: ReportType;
    diagnosis: string;
    prescription: string;
    status: ReportStatus;
    createdAt: string;
    completedAt: string | null;
    deletedAt: string | null;
}
