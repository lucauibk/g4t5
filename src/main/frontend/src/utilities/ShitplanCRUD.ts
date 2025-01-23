import axios from "axios";
import {ShiftPlan} from "../DTO/ShiftPlan";


const getShiftPlans = async (departmentId: number): Promise<ShiftPlan[]> => {
    const response = await axios.get<ShiftPlan[]>(`/api/shiftPlans/department/${departmentId}`);
    return response.data;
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

export default { getShiftPlans, createShiftPlan, addShiftToPlan };
