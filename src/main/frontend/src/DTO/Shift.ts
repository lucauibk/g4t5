/**
 * Interface for the Shift DTO
 */
export interface ShiftDTO {
    id?: number;
    shiftPlanId: number;
    userIds: number[];
    startDate: string;
    endDate: string;
}

/**
 * Class representing a Shift
 */
export class Shift implements ShiftDTO {
    id?: number;
    shiftPlanId: number;
    userIds: number[] = [];
    startDate: string;
    endDate: string;

    /**
     * Constructor for the Shift class
     * @param data :ShiftDTO object
     */
    constructor(data: ShiftDTO) {
        this.id = data.id;
        this.shiftPlanId = data.shiftPlanId;
        this.userIds = data.userIds ?? [];
        this.startDate = data.startDate;
        this.endDate = data.endDate;
    }

    /**
     * Serialize the Shift instance to JSON
     * @returns JSON object for API interaction
     */
    toJSON(): ShiftDTO {
        return {
            id: this.id,
            shiftPlanId: this.shiftPlanId,
            userIds: this.userIds,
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
            userIds: [],
            startDate: new Date().toISOString(),
            endDate: new Date().toISOString(),
        });
    }

    /**
     * Create a Shift instance from a JSON object
     * @param json :Any valid JSON object
     * @returns Shift instance
     */
    static fromJSON(json: any): Shift {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for Shift');
        }
        return new Shift({
            id: json.id,
            shiftPlanId: json.shiftPlanId,
            userIds: json.userIds ?? [],
            startDate: json.startDate,
            endDate: json.endDate,
        });
    }
}
