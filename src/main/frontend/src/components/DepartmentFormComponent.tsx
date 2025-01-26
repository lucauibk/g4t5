import React, { useState } from "react";
import { Userx } from "../DTO/Userx";
import { DepartmentDTO, Department } from "../DTO/Department";

interface DepartmentFormProps {
    managers: Userx[];
    employees: Userx[];
    onSubmit: (department: DepartmentDTO) => void;
}

/**
 * DepartmentFormComponent
 *
 * This component renders a form to create a new department. It allows the user to input the department name,
 * select a manager from a list of managers, and select multiple employees from a list of employees.
 *
 */
const DepartmentFormComponent: React.FC<DepartmentFormProps> = ({ managers, employees, onSubmit }) => {
    const [form, setForm] = useState<DepartmentDTO>({
        name: "",
        managerId: undefined,
        employeeIds: [],
        shiftPlanIds: [],
    });

    /**
     * Handles input changes for the form fields.
     *
     * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} e - The input change event
     */
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "managerId" ? Number(value) : value,
        }));
    };

    /**
     * Handles the selection of employees.
     *
     * @param {number} id - The ID of the employee to select or deselect
     */
    const handleEmployeeSelection = (id: number) => {
        setForm((prev) => {
            const employeeIds = prev.employeeIds.includes(id)
                ? prev.employeeIds.filter((eid) => eid !== id)
                : [...prev.employeeIds, id];
            return { ...prev, employeeIds };
        });
    };

    /**
     * Handles the form submission.
     */
    const handleSubmit = () => {
        const newDepartment = new Department(form);
        onSubmit(newDepartment.toJSON());
        setForm({
            name: "",
            managerId: undefined,
            employeeIds: [],
            shiftPlanIds: [],
        });
    };

    return (
        <div className="department-form text-customWhite-dark">
            <h2>Create New Department</h2>
            <input
                type="text"
                name="name"
                placeholder="Department Name"
                value={form.name}
                onChange={handleInputChange}
            />
            <select name="managerId" value={form.managerId || ""} onChange={handleInputChange}>
                <option value="">Select Manager</option>
                {managers.map((manager) => (
                    <option key={manager.id} value={manager.id}>
                        {manager.firstName} {manager.lastName}
                    </option>
                ))}
            </select>
            <div className="employee-selection text-customWhite-dark">
                <h3>Select Employees</h3>
                {employees.map((employee) => (
                    <label key={employee.id}>
                        <input
                            type="checkbox"
                            value={employee.id}
                            checked={form.employeeIds.includes(employee.id as number)}
                            onChange={() => handleEmployeeSelection(employee.id as number)}
                        />
                        <span>{employee.firstName} {employee.lastName}</span>
                    </label>
                ))}
            </div>
            <button onClick={handleSubmit}>Add Department</button>
        </div>
    );
};

export default DepartmentFormComponent;