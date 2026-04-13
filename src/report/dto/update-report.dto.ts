import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ReportType, ReportStatus } from '../types';

export class UpdateReportDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsEnum(ReportType)
  type?: ReportType;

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
