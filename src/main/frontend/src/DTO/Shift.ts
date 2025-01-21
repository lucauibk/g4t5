import {UserDTO} from "./Userx";


/**
 * Interface for Shift DTO from Backend and Frontend
 */
export interface ShiftDTO {
    id?: number;
    shiftPlanId: number;
    users: UserDTO[]; // Vollständige Benutzerobjekte
    startDate: string;
    endDate: string;
}

/**
 * Class representing a Shift
 */
export class Shift implements ShiftDTO {
    id?: number;
    shiftPlanId: number;
    users: UserDTO[];
    startDate: string;
    endDate: string;

    constructor(data: ShiftDTO) {
        this.id = data.id;
        this.shiftPlanId = data.shiftPlanId;
        this.users = data.users || [];
        this.startDate = data.startDate;
        this.endDate = data.endDate;
    }

    /**
     * Serialize the Shift instance to JSON
     * @returns ShiftDTO object
     */
    toJSON(): ShiftDTO {
        return {
            id: this.id,
            shiftPlanId: this.shiftPlanId,
            users: [...this.users], // Vollständige Benutzerobjekte beibehalten
            startDate: this.startDate,
            endDate: this.endDate,
        };
    }

    /**
     * Create an empty Shift instance
     * @returns Shift instance with default values
     */
    static empty(): Shift {
        return new Shift({
            id: undefined,
            shiftPlanId: 0,
            users: [],
            startDate: new Date().toISOString(),
            endDate: new Date().toISOString(),
        });
    }
}
