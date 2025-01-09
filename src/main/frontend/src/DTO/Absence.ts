/**
 * Interface for the Absence DTO
 */
export interface AbsenceDTO {
    id?: number;
    userId: number;
    startDateTime: string;
    endDateTime: string;
    recurring: boolean;
}

/**
 * Class representing an Absence
 */
export class Absence implements AbsenceDTO {
    id?: number;
    userId: number;
    startDateTime: string;
    endDateTime: string;
    recurring: boolean;

    /**
     * Constructor for the Absence class
     * @param data :AbsenceDTO object
     */
    constructor(data: AbsenceDTO) {
        this.id = data.id;
        this.userId = data.userId;
        this.startDateTime = data.startDateTime;
        this.endDateTime = data.endDateTime;
        this.recurring = data.recurring;
    }

    /**
     * Serialize the Absence instance to JSON
     * @returns JSON object for API interaction
     */
    toJSON(): AbsenceDTO {
        return {
            id: this.id,
            userId: this.userId,
            startDateTime: this.startDateTime,
            endDateTime: this.endDateTime,
            recurring: this.recurring,
        };
    }

    /**
     * Create an empty Absence instance
     * @returns Absence instance with default values
     */
    static empty(): Absence {
        return new Absence({
            id: undefined,
            userId: 0,
            startDateTime: new Date().toISOString(),
            endDateTime: new Date().toISOString(),
            recurring: false,
        });
    }

    /**
     * Create an Absence instance from a JSON object
     * @param json :Any valid JSON object
     * @returns Absence instance
     */
    static fromJSON(json: any): Absence {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for Absence');
        }
        return new Absence({
            id: json.id,
            userId: json.userId,
            startDateTime: json.startDateTime,
            endDateTime: json.endDateTime,
            recurring: json.recurring,
        });
    }
}
