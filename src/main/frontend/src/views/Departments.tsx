import React, { useEffect, useState } from "react";
import axios from "axios";
import DepartmentForm from "../components/DepartmentFormComponent";
import DepartmentList from "../components/DepartmentListComponent";

interface User {
    id: string;
    fullName: string;
}

interface Department {
    id: string;
    name: string;
    description: string;
    managerId?: string;
    employeeIds: string[];
}

const Departments: React.FC = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [managers, setManagers] = useState<User[]>([]);
    const [employees, setEmployees] = useState<User[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [deptResponse, managerResponse, employeeResponse] = await Promise.all([
                    axios.get("/api/departments"),
                    axios.get("/api/users?role=MANAGER"),
                    axios.get("/api/users?role=EMPLOYEE"),
                ]);
                setDepartments(deptResponse.data);
                setManagers(managerResponse.data);
                setEmployees(employeeResponse.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const handleAddDepartment = async (newDepartment: {
        name: string;
        description: string;
        managerId: string;
        employeeIds: string[];
    }) => {
        try {
            const response = await axios.post("/api/departments", newDepartment);
            setDepartments([...departments, response.data]);
        } catch (error) {
            console.error("Error adding department:", error);
        }
    };

    return (
        <div className="department-container">
            <h1>Department Management</h1>
            <DepartmentForm
                managers={managers}
                employees={employees}
                onSubmit={handleAddDepartment}
            />
            <DepartmentList
                departments={departments}
                managers={managers}
                employees={employees}
            />
        </div>
    );
};

export default Departments;
