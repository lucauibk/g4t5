import axios from 'axios';

import {Availability, AvailabilityDTO} from "../DTO/Availability";

/**
 * Fetch all availabilities for a given user
 * @param userId - The ID of the user
 * @returns Array of Availability instances
 */
export async function fetchUserAvailabilities(userId: number): Promise<Availability[]> {
    try {
        const response = await axios.get<AvailabilityDTO[]>(`abwesenheit/${userId}`,
           // Übergebe den User ID als Query-Parameter
        );

        // Transformiere die Antwort in Availability-Objekte
        return response.data.map(Availability.fromJSON);
    } catch (error) {
        console.error('Error fetching availabilities:', error);
        throw error;
    }
}
/**
 * Fetch all availabilities for all users
 * @returns Array of Availability instances
 */
export async function fetchAllAvailabilities(): Promise<Availability[]> {
    try {
        const response = await axios.get<AvailabilityDTO[]>('/abwesenheit');

        // Transformiere die Antwort in Availability-Objekte
        return response.data.map(Availability.fromJSON);
    } catch (error) {
        console.error('Error fetching all availabilities:', error);
        throw error;
    }
}
