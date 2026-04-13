import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { FileStorageService } from '../storage/file-storage.service';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

const COLLECTION = 'patients';
const PAGE_SIZE = 10;

@Injectable()
export class PatientService {
  constructor(private readonly storage: FileStorageService) {}

  private active(tenantId: string): Patient[] {
    return this.storage
      .readAll<Patient>(COLLECTION)
      .filter((p) => p.tenantId === tenantId && p.deletedAt === null);
  }

  create(tenantId: string, dto: CreatePatientDto): Patient {
    const patient: Patient = {
      id: uuidv4(),
      tenantId,
      firstName: dto.firstName,
      lastName: dto.lastName,
      fiscalCode: dto.fiscalCode,
      email: dto.email || '',
      phone: dto.phone || '',
      dateOfBirth: dto.dateOfBirth || '',
      gender: dto.gender || '',
      address: dto.address || '',
      deletedAt: null,
    };
    return this.storage.create<Patient>(COLLECTION, patient);
  }

  findAll(tenantId: string, page: number): { items: Patient[]; totalPages: number } {
    const all = this.active(tenantId);
    const totalPages = Math.ceil(all.length / PAGE_SIZE) || 1;
    const items = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return { items, totalPages };
  }

  findOne(tenantId: string, id: string): Patient {
    const patient = this.storage.findById<Patient>(COLLECTION, id);
    if (!patient || patient.tenantId !== tenantId || patient.deletedAt !== null) {
      throw new NotFoundException('Patient not found');
    }
    return patient;
  }

  search(tenantId: string, searchTerm: string): Patient[] {
    const term = searchTerm.toLowerCase();
    return this.active(tenantId).filter(
      (p) =>
        p.firstName.toLowerCase().includes(term) ||
        p.lastName.toLowerCase().includes(term) ||
        p.email.toLowerCase().includes(term) ||
        p.fiscalCode.toLowerCase().includes(term),
    );
  }

  update(tenantId: string, id: string, dto: UpdatePatientDto): Patient {
    this.findOne(tenantId, id);
    const updated = this.storage.update<Patient>(COLLECTION, id, dto);
    return updated;
  }

  remove(tenantId: string, id: string): void {
    this.findOne(tenantId, id);
    this.storage.softDelete<Patient>(COLLECTION, id);
  }
}
