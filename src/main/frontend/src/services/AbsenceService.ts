import axios from "axios";
import { AbsenceDTO } from "../DTO/Absence";

class AbsenceService {
    static async fetchAbsences(isAdmin: boolean): Promise<AbsenceDTO[]> {
        const endpoint = isAdmin ? "/api/absences" : "/api/users/absents";
        const response = await axios.get<AbsenceDTO[]>(endpoint);
        return response.data; // Return raw DTOs
    }

    static async createAbsence(absence: AbsenceDTO): Promise<AbsenceDTO> {
        const response = await axios.post<AbsenceDTO>("/api/absences", absence, {
            headers: { "Content-Type": "application/json" },
        });
        return response.data; // Return the created DTO
    }

    static async deleteAbsence(id: number): Promise<void> {
        await axios.delete(`/api/absences/${id}`);
    }
}

export default AbsenceService;
