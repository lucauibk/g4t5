import axios from "axios";
import {Userx} from "../DTO/Userx";


const getDepartmentUsers = async (departmentId: number): Promise<Userx[]> => {
    const response = await axios.get<Userx[]>(`/api/department/${departmentId}/users`);
    console.log(response.data)
    return response.data;
};
export const fetchDepartments = async (): Promise<{ id: number; name: string }[]> => {
    const response = await axios.get("http://localhost:8080/api/department");
    return response.data;
};

const fetchDepartmentsForManager = async (managerId: number) => {
    try {
        const response = await axios.get(`/api/department/manager/${managerId}`);
        return response.data;
    } catch (error) {
        console.error("Fehler beim Laden der Departments:", error);
        return [];
    }
};

export default { getDepartmentUsers, fetchDepartments,fetchDepartmentsForManager };