import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ReportType, ReportStatus } from '../types';

export class CreateReportDto {
  @IsString()
  title: string;

  @IsEnum(ReportType)
  type: ReportType;

  @IsOptional()
  @IsString()
  patientId?: string;

  @IsOptional()
  @IsString()
  diagnosis?: string;

  @IsOptional()
  @IsString()
  prescription?: string;

  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;
}
