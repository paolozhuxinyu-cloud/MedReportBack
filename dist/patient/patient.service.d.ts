import { FileStorageService } from '../storage/file-storage.service';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
export declare class PatientService {
    private readonly storage;
    constructor(storage: FileStorageService);
    private active;
    create(tenantId: string, dto: CreatePatientDto): Patient;
    findAll(tenantId: string, page: number): {
        items: Patient[];
        totalPages: number;
    };
    findOne(tenantId: string, id: string): Patient;
    search(tenantId: string, searchTerm: string): Patient[];
    update(tenantId: string, id: string, dto: UpdatePatientDto): Patient;
    remove(tenantId: string, id: string): void;
}
