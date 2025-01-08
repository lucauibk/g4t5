import React, { useState } from "react";

interface User {
    id: string;
    fullName: string;
}

interface DepartmentFormProps {
    managers: User[];
    employees: User[];
    onSubmit: (department: {
        name: string;
        description: string;
        managerId: string;
        employeeIds: string[];
    }) => void;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({
                                                           managers,
                                                           employees,
                                                           onSubmit,
                                                       }) => {
    const [form, setForm] = useState({
        name: "",
        description: "",
        managerId: "",
        employeeIds: [] as string[],
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleEmployeeSelection = (id: string) => {
        setForm((prev) => {
            const employeeIds = prev.employeeIds.includes(id)
                ? prev.employeeIds.filter((eid) => eid !== id)
                : [...prev.employeeIds, id];
            return { ...prev, employeeIds };
        });
    };

    const handleSubmit = () => {
        onSubmit(form);
        setForm({
            name: "",
            description: "",
            managerId: "",
            employeeIds: [],
        });
    };

    return (
        <div className="department-form">
            <h2>Create New Department</h2>
            <input
                type="text"
                name="name"
                placeholder="Department Name"
                value={form.name}
                onChange={handleInputChange}
            />
            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                    handleInputChange(e as unknown as React.ChangeEvent<HTMLInputElement>)
                }
            />
            <select
                name="managerId"
                value={form.managerId}
                onChange={handleInputChange}
            >
                <option value="">Select Manager</option>
                {managers.map((manager) => (
                    <option key={manager.id} value={manager.id}>
                        {manager.fullName}
                    </option>
                ))}
            </select>
            <div className="employee-selection">
                <h3>Select Employees</h3>
                {employees.map((employee) => (
                    <label key={employee.id}>
                        <input
                            type="checkbox"
                            value={employee.id}
                            checked={form.employeeIds.includes(employee.id)}
                            onChange={() => handleEmployeeSelection(employee.id)}
                        />
                        {employee.fullName}
                    </label>
                ))}
            </div>
            <button onClick={handleSubmit}>Add Department</button>
        </div>
    );
};

export default DepartmentForm;
