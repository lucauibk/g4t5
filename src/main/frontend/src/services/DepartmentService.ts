import axios from "axios";
import { DepartmentDTO, Department } from "../DTO/Department";

class DepartmentService {
    static async fetchDepartments(): Promise<Department[]> {
        const response = await axios.get("/api/department");
        return response.data.map((dto: DepartmentDTO) => Department.fromJSON(dto));
    }

    static async addDepartment(department: DepartmentDTO): Promise<Department> {
        const response = await axios.post("/api/department/save", department);
        return Department.fromJSON(response.data);
    }

    static async deleteDepartment(departmentId: number): Promise<void> {
        await axios.delete(`/api/department/${departmentId}`);
    }
}

export default DepartmentService;
