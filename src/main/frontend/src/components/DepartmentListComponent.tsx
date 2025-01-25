import React from "react";
import { Userx } from "../DTO/Userx";
import { Department } from "../DTO/Department";

interface DepartmentListProps {
    departments: Department[];
    managers: Userx[];
    employees: Userx[];
    onDelete: (departmentId: number) => void;
}

/**
 * DepartmentListComponent
 *
 * This component renders a list of departments, displaying their names, managers, and employees.
 * It also provides a delete button for each department.
 *
 * @component
 * @param {DepartmentListProps} props - The component props
 * @param {Department[]} props.departments - The list of departments to display
 * @param {Userx[]} props.managers - The list of managers to find the manager of each department
 * @param {Userx[]} props.employees - The list of employees to find the employees of each department
 * @param {function} props.onDelete - The function to call when a department is deleted
 * @returns {JSX.Element} The rendered DepartmentListComponent
 */
const DepartmentListComponent: React.FC<DepartmentListProps> = ({ departments, managers, employees, onDelete }) => {
    return (
        <div className="department-list">
            <h2 className="department-list__header">Existing Departments</h2>
            <table className="department-list__table">
                <thead className="department-list__thead">
                <tr className="department-list__row">
                    <th className="department-list__cell department-list__cell--header">Name</th>
                    <th className="department-list__cell department-list__cell--header">Manager</th>
                    <th className="department-list__cell department-list__cell--header">Employees</th>
                    <th className="department-list__cell department-list__cell--header">Actions</th>
                </tr>
                </thead>
                <tbody className="department-list__tbody">
                {departments.map((dept) => (
                    <tr key={dept.id} className="department-list__row department-list__row--body">
                        <td className="department-list__cell department-list__cell--name">{dept.name}</td>
                        <td className="department-list__cell department-list__cell--manager">
                            {managers.find((m) => m.id === dept.managerId)?.fullName || "No Manager"}
                        </td>
                        <td className="department-list__cell department-list__cell--employees">
                            {dept.employeeIds?.length > 0
                                ? dept.employeeIds
                                    .map((eid) => {
                                        const employee = employees.find((e) => e.id === eid);
                                        return employee
                                            ? `${employee.firstName} ${employee.lastName}`.trim()
                                            : `Unknown (ID: ${eid})`;
                                    })
                                    .join(", ")
                                : "No employees assigned"}
                        </td>
                        <td className="department-list__cell department-list__cell--actions">
                            <button
                                className="department-list__delete-btn"
                                onClick={() => onDelete(dept.id as number)}
                            >
                                Delete
                                <i className="pi pi-trash" style={{marginLeft:"8px"}}></i>
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default DepartmentListComponent;