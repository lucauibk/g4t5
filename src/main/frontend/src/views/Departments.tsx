import React, { useEffect, useState } from "react";
import DepartmentForm from "../components/DepartmentFormComponent";
import DepartmentList from "../components/DepartmentListComponent";
import DepartmentService from "../services/DepartmentService";
import NavbarComponent from "../components/NavbarComponent";
import {FooterComponent} from "../components/FooterComponent";
import {Userx, UserxRole} from "../DTO/Userx";
import { Department, DepartmentDTO } from "../DTO/Department";
import axios from "axios";
import "../styles/Departments.css"

const Departments: React.FC = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [managers, setManagers] = useState<Userx[]>([]);
    const [employees, setEmployees] = useState<Userx[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const [userResponse, deptResponse] = await Promise.all([
                axios.get("/api/users"),
                axios.get("/api/department"),
            ]);
            const allUsers: Userx[] = userResponse.data;
            const departmentData: DepartmentDTO[] = deptResponse.data;

            setManagers(allUsers.filter((user) => user.roles.includes(UserxRole.MANAGER)));
            setEmployees(allUsers.filter((user) => user.roles.includes(UserxRole.EMPLOYEE)));
            setDepartments(departmentData.map((dto) => Department.fromJSON(dto)));
        };
        fetchData();
    }, []);

    const handleAddDepartment = async (newDepartment: DepartmentDTO) => {
        const addedDepartment = await DepartmentService.addDepartment(newDepartment);
        setDepartments((prev) => [...prev, addedDepartment]);
    };

    const handleDeleteDepartment = async (departmentId: number) => {
        if (window.confirm("Are you sure?")) {
            await DepartmentService.deleteDepartment(departmentId);
            setDepartments((prev) => prev.filter((dept) => dept.id !== departmentId));
        }
    };

    return (
        <div>
            <NavbarComponent />
            <div className="departments-page">
                <h1>Department Management</h1>
                <DepartmentForm managers={managers} employees={employees} onSubmit={handleAddDepartment} />
                <DepartmentList departments={departments} managers={managers} employees={employees} onDelete={handleDeleteDepartment} />
            </div>
            <FooterComponent />
        </div>
    );
};

export default Departments;
