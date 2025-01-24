import axios from "axios";
import {ShiftPlan} from "../DTO/ShiftPlan";


const fetchShiftsForDepartment = async (departmentId: number) => {
    try {
        const response = await axios.get(`/api/shiftPlans/department/${departmentId}`);

        console.log(`Data for Department ${departmentId}:`, response.data); // Debug-Ausgabe
        return response.data;
    } catch (error) {
        console.error("Fehler beim Laden der Schichten:", error);
        return [];
    }
};
export const createShiftPlan = async (data: {
    departmentId: number;
    status: string[];
    shifts: [];
    weekStartDate: string;
}): Promise<void> => {
    console.log(data)
    await axios.post("http://localhost:8080/api/shiftPlans", data, {
        headers: { "Content-Type": "application/json" },
    });
};

export const addShiftToPlan = async (shiftPlanId: number, data: { users: []; startDate: string; endDate: string }): Promise<void> => {
    console.log(data)
    await axios.post(`http://localhost:8080/api/shiftPlans/${shiftPlanId}/addShift`, data, {
        headers: { "Content-Type": "application/json" },
    });
};

export const fetchShiftPlans = async (): Promise<ShiftPlan[]> => {
    const response = await axios.get<ShiftPlan[]>("/api/shiftPlans");
    return response.data;
};

export default { fetchShiftsForDepartment, createShiftPlan, addShiftToPlan };
