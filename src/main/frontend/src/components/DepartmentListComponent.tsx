import React from "react";
import { Userx } from "../DTO/Userx"; // Importiere das DTO

interface Department {
    id: number; // Department ID als number
    name: string;
    managerId?: number; // Manager ID als number
    employeeIds: number[]; // Mitarbeiter-IDs als number[]
}

interface DepartmentListProps {
    departments: Department[];
    managers: Userx[];
    employees: Userx[];
}

const DepartmentList: React.FC<DepartmentListProps> = ({
                                                           departments,
                                                           managers,
                                                           employees,
                                                       }) => {
    return (
        <div className="department-list">
            <h2>Existing Departments</h2>
            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Manager</th>
                    <th>Employees</th>
                </tr>
                </thead>
                <tbody>
                {departments.map((dept) => (
                    <tr key={dept.id}>
                        <td>{dept.name}</td>
                        <td>
                            {managers.find((m) => m.id === dept.managerId)?.fullName ||
                                "No Manager"}
                        </td>
                        <td>
                            {dept.employeeIds
                                .map(
                                    (eid) =>
                                        employees.find((e) => e.id === eid)?.fullName || ""
                                )
                                .join(", ")}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default DepartmentList;
