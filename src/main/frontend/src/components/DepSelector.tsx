import React from "react";

interface DepartmentSelectorProps {
    departments: { id: number; name: string }[];
    selectedDepartment: number | null;
    onChange: (departmentId: number) => void;
}

/**
 * DepSelector component
 *
 * This component renders a dropdown selector for departments. It allows the user to select a department from a list.
 *
 */
const DepSelector: React.FC<DepartmentSelectorProps> = ({ departments, selectedDepartment, onChange }) => {
    return (
        <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Department auswählen:</label>
            <select
                value={selectedDepartment ?? ""}
                onChange={(e) => onChange(Number(e.target.value))}
                className="border border-gray-300 rounded-md p-2 w-full"
            >
                {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                        {dept.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default DepSelector;