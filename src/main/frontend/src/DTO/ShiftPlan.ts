// Importiere Shift, falls nicht bereits vorhanden
import { Shift } from './Shift';
export enum ShiftPlanStatus {
    IN_DRAFT = 'IN_DRAFT',
    PUBLISHED = 'PUBLISHED',
    DEACTIVATED = 'DEACTIVATED'

}
/**
 * Interface for the ShiftPlan DTO
 */
export interface ShiftPlanDTO {
    id?: number;
    departmentId: number;
    status: ShiftPlanStatus[];
    shifts: Shift[]; // Ändern von number[] zu Shift[]
    weekStartDate: string;
}

/**
 * Class representing a ShiftPlan
 */
export class ShiftPlan implements ShiftPlanDTO {
    id?: number;
    departmentId: number;
    status: ShiftPlanStatus[];
    shifts: Shift[] = []; // Ändern von number[] zu Shift[]
    weekStartDate: string;

    constructor(data: ShiftPlanDTO) {
        this.id = data.id;
        this.departmentId = data.departmentId;
        this.status = data.status;
        this.shifts = data.shifts ?? [];
        this.weekStartDate = data.weekStartDate;
    }

    toJSON(): ShiftPlanDTO {
        return {
            id: this.id,
            departmentId: this.departmentId,
            status: this.status,
            shifts: this.shifts, // Enthält vollständige Shift-Objekte
            weekStartDate: this.weekStartDate,
        };
    }
}
