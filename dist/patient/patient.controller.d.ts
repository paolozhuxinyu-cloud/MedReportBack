import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
export declare class PatientController {
    private readonly patientService;
    constructor(patientService: PatientService);
    create(req: any, dto: CreatePatientDto): import("./entities/patient.entity").Patient;
    findAll(req: any, page: string): {
        items: import("./entities/patient.entity").Patient[];
        totalPages: number;
    };
    findOne(req: any, id: string): import("./entities/patient.entity").Patient;
    search(req: any, searchTerm: string): import("./entities/patient.entity").Patient[];
    update(req: any, id: string, dto: UpdatePatientDto): import("./entities/patient.entity").Patient;
    remove(req: any, id: string): {
        success: boolean;
    };
}
