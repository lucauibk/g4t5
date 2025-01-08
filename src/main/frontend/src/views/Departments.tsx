import React, { useEffect, useState } from "react";
import axios from "axios";
import DepartmentForm from "../components/DepartmentFormComponent";
import DepartmentList from "../components/DepartmentListComponent";
import NavbarComponent from "../components/NavbarComponent";
import "../styles/Departments.css"; // Ensure the stylesheet is imported correctly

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
        <div className="departments-page">
            <NavbarComponent />
            <div className="departments-container">
                <h1 className="departments-header">Department Management</h1>
                <div className="departments-form-section">
                    <DepartmentForm
                        managers={managers}
                        employees={employees}
                        onSubmit={handleAddDepartment}
                    />
                </div>
                <div className="departments-list-section">
                    <DepartmentList
                        departments={departments}
                        managers={managers}
                        employees={employees}
                    />
                </div>
            </div>
        </div>
    );
};

export default Departments;
