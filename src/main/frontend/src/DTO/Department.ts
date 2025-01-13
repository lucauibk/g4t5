/**
 * Interface for the Department DTO
 */
export interface DepartmentDTO {
    id?: number;
    name: string;
    shiftPlanIds: number[];
    employeeIds: number[];
    managerId?:number;
}

/**
 * Class representing a Department
 */
export class Department implements DepartmentDTO {
    id?: number;
    name: string;
    shiftPlanIds: number[] = [];
    employeeIds: number[] = [];
    managerId?: number;

    /**
     * Constructor for the Department class
     * @param data :DepartmentDTO object
     */
    constructor(data: DepartmentDTO) {
        this.id = data.id;
        this.name = data.name;
        this.shiftPlanIds = data.shiftPlanIds ?? [];
        this.employeeIds = data.employeeIds ?? [];
        this.managerId = data.managerId;
    }

    /**
     * Serialize the Department instance to JSON
     * @returns JSON object for API interaction
     */
    toJSON(): DepartmentDTO {
        return {
            id: this.id,
            name: this.name,
            shiftPlanIds: this.shiftPlanIds,
            employeeIds: this.employeeIds,
            managerId: this.managerId,
        };
    }

    /**
     * Create an empty Department instance
     * @returns Department instance with default values
     */
    static empty(): Department {
        return new Department({
            id: undefined,
            name: '',
            shiftPlanIds: [],
            employeeIds: [],
            managerId: undefined,
        });
    }

    /**
     * Create a Department instance from a JSON object
     * @param json :Any valid JSON object
     * @returns Department instance
     */
    static fromJSON(json: any): Department {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for Department');
        }
        return new Department({
            id: json.id,
            name: json.name,
            shiftPlanIds: json.shiftPlanIds ?? [],
            employeeIds: json.employeeIds ?? [],
            managerId : json.managerId,
        });
    }
}
