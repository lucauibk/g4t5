import axios from "axios";
import { Shift } from "../DTO/Shift";

export const fetchShifts = async (): Promise<Shift[]> => {
    const response = await axios.get<Shift[]>("/api/shift");
    return response.data;
};

export const assignUserToShift = async (shiftId: number, userId: number): Promise<void> => {
    await axios.post(`/api/shift/${shiftId}/assign/${userId}`);
};

export const ShiftCrud = {
    fetchShifts,
    assignUserToShift
}