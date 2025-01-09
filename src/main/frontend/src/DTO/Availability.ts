/**
 * Interface for the Availability DTO
 */


export interface AvailabilityDTO {
    id?: number;
    userId: number;
    startDateTime: string;
    endDateTime: string;
    recurring: boolean;


}


/**
 * Class representing an Availability
 */
export class Availability implements AvailabilityDTO {
    id?: number;
    userId: number;
    startDateTime: string;
    endDateTime: string;
    recurring: boolean;

    /**
     * Constructor for the Availability class
     * @param data :AvailabilityDTO object
     */
    constructor(data: AvailabilityDTO) {
        this.id = data.id;
        this.userId = data.userId;
        this.startDateTime = data.startDateTime;
        this.endDateTime = data.endDateTime;
        this.recurring = data.recurring;
    }

    /**
     * Serialize the Availability instance to JSON
     * @returns JSON object for API interaction
     */
    toJSON(): AvailabilityDTO {
        return {
            id: this.id,
            userId: this.userId,
            startDateTime: this.startDateTime,
            endDateTime: this.endDateTime,
            recurring: this.recurring,
        };
    }

    /**
     * Create an empty Availability instance
     * @returns Availability instance with default values
     */
    static empty(): Availability {
        return new Availability({
            id: undefined,
            userId: 0,
            startDateTime: new Date().toISOString(),
            endDateTime: new Date().toISOString(),
            recurring: false,
        });
    }

    /**
     * Create an Availability instance from a JSON object
     * @param json :Any valid JSON object
     * @returns Availability instance
     */
    static fromJSON(json: any): Availability {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for Availability');
        }
        return new Availability({
            id: json.id,
            userId: json.userId,
            startDateTime: json.startDateTime,
            endDateTime: json.endDateTime,
            recurring: json.recurring,
        });
    }
}
