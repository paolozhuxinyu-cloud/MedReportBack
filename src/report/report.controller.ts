import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { ReportService } from './report.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';

@Controller('report')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Post('create')
  create(@Req() req: any, @Body() dto: CreateReportDto) {
    return this.reportService.create(req.user.userId, dto);
  }

  @Get('reports/:page')
  findAll(@Req() req: any, @Param('page') page: string) {
    return this.reportService.findAll(req.user.userId, parseInt(page, 10));
  }

  @Get('patient-reports/:patientId/:page')
  findByPatient(
    @Req() req: any,
    @Param('patientId') patientId: string,
    @Param('page') page: string,
  ) {
    return this.reportService.findByPatient(req.user.userId, patientId, parseInt(page, 10));
  }

  @Get('recent-reports')
  getRecent(@Req() req: any) {
    return this.reportService.getRecent(req.user.userId);
  }

  @Get('counts')
  getCounts(@Req() req: any) {
    return this.reportService.getCountsByStatus(req.user.userId);
  }

  @Get('pdf/:id')
  getPdf(@Req() req: any, @Param('id') id: string, @Res() res: Response) {
    this.reportService.generatePdf(req.user.userId, id, res);
  }

  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.reportService.findOne(req.user.userId, id);
  }

  @Post('update/:id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateReportDto) {
    return this.reportService.update(req.user.userId, id, dto);
  }

  @Delete('delete/:id')
  remove(@Req() req: any, @Param('id') id: string) {
    this.reportService.remove(req.user.userId, id);
    return { success: true };
  }
}
