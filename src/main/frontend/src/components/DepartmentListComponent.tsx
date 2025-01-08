import React from "react";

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

interface DepartmentListProps {
    departments: Department[];
    managers: User[];
    employees: User[];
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
                    <th>Description</th>
                    <th>Manager</th>
                    <th>Employees</th>
                </tr>
                </thead>
                <tbody>
                {departments.map((dept) => (
                    <tr key={dept.id}>
                        <td>{dept.name}</td>
                        <td>{dept.description}</td>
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
