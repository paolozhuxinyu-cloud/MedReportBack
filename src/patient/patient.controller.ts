import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post('create')
  create(@Req() req: any, @Body() dto: CreatePatientDto) {
    return this.patientService.create(req.user.userId, dto);
  }

  @Get('patients/:page')
  findAll(@Req() req: any, @Param('page') page: string) {
    return this.patientService.findAll(req.user.userId, parseInt(page, 10));
  }

  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.patientService.findOne(req.user.userId, id);
  }

  @Get('search/:searchTerm')
  search(@Req() req: any, @Param('searchTerm') searchTerm: string) {
    return this.patientService.search(req.user.userId, searchTerm);
  }

  @Post('update/:id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdatePatientDto) {
    return this.patientService.update(req.user.userId, id, dto);
  }

  @Delete('delete/:id')
  remove(@Req() req: any, @Param('id') id: string) {
    this.patientService.remove(req.user.userId, id);
    return { success: true };
  }
}
