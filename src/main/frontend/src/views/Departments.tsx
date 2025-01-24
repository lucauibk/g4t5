import React, { useEffect, useState } from "react";
import axios from "axios";
import DepartmentForm from "../components/DepartmentFormComponent";
import DepartmentList from "../components/DepartmentListComponent";
import NavbarComponent from "../components/NavbarComponent";
import { Userx, UserxRole } from "../DTO/Userx";
import "../styles/Departments.css";
import { FooterComponent } from "../components/FooterComponent";
import { Department, DepartmentDTO } from "../DTO/Department";

const Departments: React.FC = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [managers, setManagers] = useState<Userx[]>([]);
    const [employees, setEmployees] = useState<Userx[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userResponse = await axios.get("api/users");
                const allUsers: Userx[] = userResponse.data;

                const managers = allUsers.filter((user) =>
                    user.roles.includes(UserxRole.MANAGER)
                );
                const employees = allUsers.filter((user) =>
                    user.roles.includes(UserxRole.EMPLOYEE)
                );

                setManagers(managers);
                setEmployees(employees);

                const deptResponse = await axios.get("api/department");
                const departmentData: DepartmentDTO[] = deptResponse.data;

                setDepartments(
                    departmentData.map((dto) => Department.fromJSON(dto))
                );
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const handleAddDepartment = async (newDepartment: DepartmentDTO) => {
        try {
            // Entferne Felder, die nicht gesendet werden sollten
            const departmentInstance = new Department(newDepartment);
            const payload = departmentInstance.toJSON();

            // Entferne das ID-Feld, wenn es undefined ist
            if (payload.id === undefined) {
                delete payload.id;
            }

            console.log("Gesendete Daten an das Backend:", payload);

            const response = await axios.post(
                "http://localhost:3000/api/department/save",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const addedDepartment = Department.fromJSON(response.data);
            setDepartments((prevDepartments) => [...prevDepartments, addedDepartment]);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Fehlerdetails:", error.response?.data);
            } else {
                console.error("Unerwarteter Fehler:", error);
            }
        }
    };
    const handleDeleteDepartment = async (departmentId: number) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );
        if (!confirmDelete) return;

        try {
            await axios.delete(`api/department/${departmentId}`);
            console.log("Department deleted:", departmentId);
            setDepartments((prev) =>
                prev.filter((department) => department.id !== departmentId)
            );
        } catch (error) {
            console.error("Error deleting department:", error);
        }
    };

    return (
        <div>
            <NavbarComponent />
            <div className="departments-page">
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
                            onDelete={handleDeleteDepartment}
                        />
                    </div>
                </div>
                <FooterComponent />
            </div>
        </div>
    );
};

export default Departments;