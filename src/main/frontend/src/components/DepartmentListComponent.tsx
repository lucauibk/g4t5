import React, { useState, useEffect } from "react";
import { Userx, UserxRole } from "../DTO/Userx";
import { Department } from "../DTO/Department";
import axios from "axios";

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
    const [managerNames, setManagerNames] = useState<Record<number, string>>({});

    useEffect(() => {
        const fetchManagers = async () => {
            const names: Record<number, string> = {};
            for (const dept of departments) {
                const managerName = await findManager(managers, dept.id);
                names[dept.id!] = managerName;
            }
            setManagerNames(names);
        };

        fetchManagers();
    }, [departments, managers]);

    async function findManager(managers: Userx[], departmentId: number | undefined): Promise<string> {
        for (const m of managers) {
            const response = await axios.get(`/api/department/${m.id}`);
            if (
                response.data === departmentId && // Prüfen, ob die Antwort zur Abteilung passt
                Array.isArray(m.roles) && // Sicherstellen, dass roles ein Array ist
                m.roles.includes(UserxRole.MANAGER) // Prüfen, ob die Rolle MANAGER vorhanden ist
            ) {
                return m.lastName; // Manager gefunden
            }
        }
        return "No Manager"; // Kein passender Manager gefunden
    }

    return (
        <div className="department-list">
            <h2 className="department-list__header">Existing Departments</h2>
            <table className="department-list__table">
                <thead className="department-list__thead">
                <tr className="department-list__row">
                    <th className="department-list__cell department-list__cell--header">Name</th>
                    <th className="department-list__cell department-list__cell--header">Manager</th>
                    <th className="department-list__cell department-list__cell--header">Employees</th>
                </tr>
                </thead>
                <tbody className="department-list__tbody">
                {departments.map((dept) => (
                    <tr
                        key={dept.id}
                        className="department-list__row department-list__row--body"
                    >
                        <td className="department-list__cell department-list__cell--name">
                            {dept.name}
                        </td>
                        <td className="department-list__cell department-list__cell--manager">
                            {managerNames[dept.id!] || "Loading..."}
                        </td>
                        <td className="department-list__cell department-list__cell--employees">
                            {dept.employeeIds && dept.employeeIds.length > 0
                                ? dept.employeeIds
                                    .map((eid) => {
                                        const employee = employees.find((e) => e.id === eid);
                                        return employee ? employee.lastName : `Unknown (ID: ${eid})`;
                                    })
                                    .join(", ")
                                : "No employees assigned"}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default DepartmentList;