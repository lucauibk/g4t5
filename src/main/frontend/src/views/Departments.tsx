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
                const userResponse = await axios.get("api/users"); // Fetch all users at once
                const allUsers: Userx[] = userResponse.data;

                // Filter users by roles array containing the desired role
                const managers = allUsers.filter((user) => user.roles.includes(UserxRole.MANAGER));
                //const managers = await axios.get("api/users/managers")
                const employees = allUsers.filter((user) => user.roles.includes(UserxRole.EMPLOYEE));
                //const employees = await axios.get("api/users/employees")

                setManagers(managers);
                setEmployees(employees);

                // Fetch departments
                const deptResponse = await axios.get("api/department/all");
                const departmentData: DepartmentDTO[] = deptResponse.data;

                // Convert department DTOs to Department instances
                setDepartments(departmentData.map((dto) => Department.fromJSON(dto)));
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const handleAddDepartment = async (newDepartment: DepartmentDTO) => {
        try {
            const departmentInstance = new Department(newDepartment);
            const response = await axios.post("api/department/save", departmentInstance.toJSON());

            // Convert response data to Department instance
            const addedDepartment = Department.fromJSON(response.data);
            setDepartments([...departments, addedDepartment]);
        } catch (error) {
            console.error("Error adding department:", error);
        }
    };

    return (
        <div>
            <NavbarComponent/>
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
                        />
                    </div>
                </div>
                <FooterComponent />
            </div>
        </div>

    );
};

export default Departments;
