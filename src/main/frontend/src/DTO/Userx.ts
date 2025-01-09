/**
 * User roles
 */
export enum UserxRole {
    ADMIN = 'ADMIN',
    MANAGER = 'MANAGER',
    EMPLOYEE = 'EMPLOYEE',
}

/**
 * Days of the week
 */
export enum Day {
    Monday = 0,
    Tuesday = 1,
    Wednesday = 2,
    Thursday = 3,
    Friday = 4,
    Saturday = 5,
    Sunday = 6,
}

/**
 * User DTO
 */
export interface UserDTO {
    id?: number;
    username: string;
    createUserId?: number | null;
    createDate: Date | null;
    updateUserId?: number | null;
    updateDate: Date | null;
    password: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    enabled: boolean;
    roles: UserxRole[];
    departmentId?: number;
    availabilities?: number[];
    shifts?: number[];
    occupied?: Day[];
}

/**
 * User class with methods for serialization and helpers
 */
export class Userx implements UserDTO {
    id?: number;
    username: string;
    createUserId?: number | null;
    createDate: Date | null;
    updateUserId?: number | null;
    updateDate: Date | null;
    password: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    enabled: boolean = true;
    roles: UserxRole[];
    departmentId?: number;
    availabilities?: number[] = [];
    shifts?: number[] = [];
    occupied?: Day[] = [];

    /**
     * Constructor for the User class
     * @param data :UserDTO object
     */
    constructor(data: UserDTO) {
        this.id = data.id;
        this.username = data.username;
        this.createUserId = data.createUserId ?? null;
        this.createDate = data.createDate ? new Date(data.createDate) : null;
        this.updateUserId = data.updateUserId ?? null;
        this.updateDate = data.updateDate ? new Date(data.updateDate) : null;
        this.password = data.password;
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.email = data.email;
        this.phone = data.phone;
        this.enabled = data.enabled;
        this.roles = data.roles;
        this.departmentId = data.departmentId;
        this.availabilities = data.availabilities ?? [];
        this.shifts = data.shifts ?? [];
        this.occupied = data.occupied ?? [];
    }

    /**
     * Getter method for the full name of the user
     * Get the full name of the user
     * @returns Full name of the user
     */
    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    /**
     * Check if the user is occupied on a specific day
     * @param day - The day to check
     * @returns True if the user is occupied on the given day
     */
    isOccupied(day: Day): boolean {
        return this.occupied?.includes(day) ?? false;
    }

    /**
     * Add a day to the user's occupied list
     * @param day - The day to add
     */
    addOccupiedDay(day: Day): void {
        if (!this.occupied) this.occupied = [];
        if (!this.occupied.includes(day)) this.occupied.push(day);
    }

    /**
     * Remove a day from the user's occupied list
     * @param day - The day to remove
     */
    removeOccupiedDay(day: Day): void {
        if (this.occupied) {
            this.occupied = this.occupied.filter(d => d !== day);
        }
    }

    /**
     * Serialize the User instance to JSON
     * @returns JSON object with the password field omitted
     */
    toJSON(): Omit<UserDTO, 'password'> {
        return {
            id: this.id,
            username: this.username,
            createUserId: this.createUserId,
            createDate: this.createDate,
            updateUserId: this.updateUserId,
            updateDate: this.updateDate,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phone: this.phone,
            enabled: this.enabled,
            roles: this.roles,
            departmentId: this.departmentId,
            availabilities: this.availabilities,
            shifts: this.shifts,
            occupied: this.occupied,
        };
    }

    /**
     * Serialize the User instance to JSON for creating a new user
     * @returns JSON object with the fields required for creating a new user
     */
    toCreateJSON(): Pick<UserDTO, 'username' | 'password' | 'firstName' | 'lastName' | 'email' | 'phone' | 'roles' | 'enabled' | 'departmentId' | 'occupied'> {
        return {
            username: this.username,
            password: this.password,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phone: this.phone,
            enabled: this.enabled,
            roles: this.roles,
            departmentId: this.departmentId,
            occupied: this.occupied,
        };
    }

    /**
     * Serialize the User instance to JSON for updating an existing user
     * @returns JSON object with the fields required for updating a user
     */
    toUpdateJSON(): Pick<UserDTO, 'id' | 'firstName' | 'lastName' | 'email' | 'phone' | 'roles' | 'enabled' | 'departmentId' | 'availabilities' | 'shifts' | 'occupied'> {
        return {
            id: this.id,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phone: this.phone,
            enabled: this.enabled,
            roles: this.roles,
            departmentId: this.departmentId,
            availabilities: this.availabilities,
            shifts: this.shifts,
            occupied: this.occupied,
        };
    }

    /**
     * Create an empty User instance
     * @returns User instance with empty fields
     */
    static empty(): Userx {
        return new Userx({
            id: undefined,
            username: '',
            createUserId: null,
            createDate: null,
            updateUserId: null,
            updateDate: null,
            password: '',
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            enabled: true,
            roles: [],
            departmentId: 0,
            availabilities: [],
            shifts: [],
            occupied: [],
        });
    }

    /**
     * Create a User instance from a JSON object
     * @param json
     * @returns User instance
     */
    static fromJSON(json: any): Userx {
        if (!json || typeof json !== 'object') {
            throw new Error('Invalid JSON for User');
        }
        return new Userx(json);
    }
}
