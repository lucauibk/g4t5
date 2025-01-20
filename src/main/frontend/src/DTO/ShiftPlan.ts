/**
 * Enum for ShiftPlanStatus
 */
export enum ShiftPlanStatus {
    IN_DRAFT = 'IN_DRAFT',
    APPROVED = 'APPROVED',
    FINALIZED = 'FINALIZED'

}

/**
 * Interface for the ShiftPlan DTO
 */
export interface ShiftPlanDTO {
    id?: number;
    departmentId: number;
    status: ShiftPlanStatus[];
    shifts: number[];
    weekStartDate: string;
}

/**
 * Class representing a ShiftPlan
 */
export class ShiftPlan implements ShiftPlanDTO {
    id?: number;
    departmentId: number;
    status: ShiftPlanStatus[];
    shifts: number[] = [];
    weekStartDate: string;

    /**
     * Constructor for the ShiftPlan class
     * @param data :ShiftPlanDTO object
     */
    constructor(data: ShiftPlanDTO) {
        this.id = data.id;
        this.departmentId = data.departmentId;
        this.status = data.status;
        this.shifts = data.shifts ?? [];
        this.weekStartDate = data.weekStartDate;
    }

    /**
     * Serialize the ShiftPlan instance to JSON
     * @returns JSON object for API interaction
     */
    toJSON(): ShiftPlanDTO {
        return {
            id: this.id,
            departmentId: this.departmentId,
            status: this.status,
            shifts: this.shifts,
            weekStartDate: this.weekStartDate,
        };
    }

    /**
     * Create an empty ShiftPlan instance
     * @returns ShiftPlan instance with default values
     */
    static empty(): ShiftPlan {
        return new ShiftPlan({
            id: undefined,
            departmentId: 0,
            status: [],
            shifts: [],
            weekStartDate: new Date().toISOString().split('T')[0],
        });
    }

    /**
     * Create a ShiftPlan instance from a JSON object
     * @param json :Any valid JSON object
     * @returns ShiftPlan instance
     */
    static fromJSON(json: any): ShiftPlan {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for ShiftPlan');
        }
        return new ShiftPlan({
            id: json.id,
            departmentId: json.departmentId,
            status: json.status,
            shifts: json.shifts,
            weekStartDate: json.weekStartDate,
        });
    }
}
