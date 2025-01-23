import axios from 'axios';

import {Absence, AbsenceDTO} from "../DTO/Absence";

/**
 * Fetch all availabilities for a given user
 * @param userId - The ID of the user
 * @returns Array of Absence instances
 */
export async function fetchUserAvailabilities(userId: number): Promise<Absence[]> {
    try {
        const response = await axios.get<AbsenceDTO[]>(`abwesenheit/${userId}`,
           // Übergebe den User ID als Query-Parameter
        );

        // Transformiere die Antwort in Absence-Objekte
        return response.data.map(Absence.fromJSON);
    } catch (error) {
        console.error('Error fetching availabilities:', error);
        throw error;
    }
}
/**
 * Fetch all availabilities for all users
 * @returns Array of Absence instances
 */
export async function fetchAllAvailabilities(): Promise<Absence[]> {
    try {
        const response = await axios.get<AbsenceDTO[]>('/api/absences');

        // Transformiere die Antwort in Absence-Objekte
        return response.data.map(Absence.fromJSON);
    } catch (error) {
        console.error('Error fetching all availabilities:', error);
        throw error;
    }
}

const getAbsences = async (): Promise<Absence[]> => {
    const response = await axios.get<Absence[]>("/api/absences");
    return response.data;
};

export default { getAbsences };

