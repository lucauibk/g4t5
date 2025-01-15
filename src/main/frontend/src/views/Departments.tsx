import React, { useEffect, useState } from "react";
import axios from "axios";
import DepartmentForm from "../components/DepartmentFormComponent";
import DepartmentList from "../components/DepartmentListComponent";
import NavbarComponent from "../components/NavbarComponent";
import { Userx, UserxRole } from "../DTO/Userx";
import "../styles/Departments.css";
import { FooterComponent } from "../components/FooterComponent";

interface Department {
    id: number; // Department ID als number
    name: string;
    managerId?: number; // Manager ID als number
    employeeIds: number[]; // Employee IDs als number[]
}

const Departments: React.FC = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [managers, setManagers] = useState<Userx[]>([]);
    const [employees, setEmployees] = useState<Userx[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userResponse = await axios.get("api/users"); // Fetch all users at once
                const allUsers: Userx[] = userResponse.data;

                // Filter users by roles array containing the desired role
                const managers = allUsers.filter((user) => user.roles.includes(UserxRole.MANAGER));
                const employees = allUsers.filter((user) => user.roles.includes(UserxRole.EMPLOYEE));

                setManagers(managers);
                setEmployees(employees);

                // Fetch departments
                const deptResponse = await axios.get("/departments");
                setDepartments(deptResponse.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const handleAddDepartment = async (newDepartment: {
        name: string;
        managerId: number; // Manager ID als number
        employeeIds: number[]; // Employee IDs als number[]
    }) => {
        try {
            const response = await axios.post("/departments", newDepartment); // add route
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
            <FooterComponent />
        </div>
    );
};

export default Departments;
