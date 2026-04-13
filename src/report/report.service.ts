import { Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import * as PDFDocument from 'pdfkit';
import { FileStorageService } from '../storage/file-storage.service';
import { Report } from './entities/report.entity';
import { ReportStatus } from './types';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';

const COLLECTION = 'reports';
const PAGE_SIZE = 10;

@Injectable()
export class ReportService {
  constructor(private readonly storage: FileStorageService) {}

  private active(tenantId: string): Report[] {
    return this.storage
      .readAll<Report>(COLLECTION)
      .filter((r) => r.tenantId === tenantId && r.deletedAt === null);
  }

  private nextReportNumber(tenantId: string): number {
    const all = this.storage
      .readAll<Report>(COLLECTION)
      .filter((r) => r.tenantId === tenantId);
    if (all.length === 0) return 1;
    return Math.max(...all.map((r) => r.reportNumber)) + 1;
  }

  create(tenantId: string, dto: CreateReportDto): Report {
    const report: Report = {
      id: uuidv4(),
      tenantId,
      patientId: dto.patientId || null,
      reportNumber: this.nextReportNumber(tenantId),
      title: dto.title,
      type: dto.type,
      diagnosis: dto.diagnosis || '',
      prescription: dto.prescription || '',
      status: dto.status || ReportStatus.Draft,
      createdAt: new Date().toISOString(),
      completedAt: null,
      deletedAt: null,
    };
    return this.storage.create<Report>(COLLECTION, report);
  }

  findAll(tenantId: string, page: number): { items: Report[]; totalPages: number } {
    const all = this.active(tenantId);
    const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
    const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return { items, totalPages };
  }

  findOne(tenantId: string, id: string): Report {
    const report = this.storage.findById<Report>(COLLECTION, id);
    if (!report || report.tenantId !== tenantId || report.deletedAt !== null) {
      throw new NotFoundException('Report not found');
    }
    return report;
  }

  findByPatient(
    tenantId: string,
    patientId: string,
    page: number,
  ): { items: Report[]; totalPages: number } {
    const all = this.active(tenantId).filter((r) => r.patientId === patientId);
    const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
    const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return { items, totalPages };
  }

  getRecent(tenantId: string): Report[] {
    return this.active(tenantId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }

  getCountsByStatus(tenantId: string): { draft: number; final: number; total: number } {
    const all = this.active(tenantId);
    const draft = all.filter((r) => r.status === ReportStatus.Draft).length;
    const final = all.filter((r) => r.status === ReportStatus.Final).length;
    return { draft, final, total: all.length };
  }

  update(tenantId: string, id: string, dto: UpdateReportDto): Report {
    this.findOne(tenantId, id);

    const changes: Partial<Report> = { ...dto };

    if (dto.status === ReportStatus.Final) {
      changes.completedAt = new Date().toISOString();
    } else if (dto.status === ReportStatus.Draft) {
      changes.completedAt = null;
    }

    return this.storage.update<Report>(COLLECTION, id, changes);
  }

  remove(tenantId: string, id: string): void {
    this.findOne(tenantId, id);
    this.storage.softDelete<Report>(COLLECTION, id);
  }

  generatePdf(tenantId: string, id: string, res: Response): void {
    const report = this.findOne(tenantId, id);

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="report-${report.reportNumber}.pdf"`,
    );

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
}
