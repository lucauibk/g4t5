import axios from "axios";
import {Userx} from "../DTO/Userx";


const getDepartmentUsers = async (departmentId: number): Promise<Userx[]> => {
    const response = await axios.get<Userx[]>(`/api/department/${departmentId}/users`);
    return response.data;
};
export const fetchDepartments = async (): Promise<{ id: number; name: string }[]> => {
    const response = await axios.get("http://localhost:8080/api/department");
    return response.data;
};

export const fetchDepartmentsForManager = async (id:number) => {
    const response = await axios.get(`/api/department/manager/${id}`);
    return response.data;
}

export default { getDepartmentUsers, fetchDepartments,fetchDepartmentsForManager };