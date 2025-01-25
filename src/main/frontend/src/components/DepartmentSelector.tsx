import React from "react";

interface DepartmentSelectorProps {
    departments: { id: number; name: string }[];
    selectedDepartment: number | null;
    onChange: (id: number) => void;
}

const DepartmentSelector: React.FC<DepartmentSelectorProps> = ({
                                                                   departments,
                                                                   selectedDepartment,
                                                                   onChange,
                                                               }) => {
    return (
        <select
            value={selectedDepartment ?? ""}
            onChange={(e) => onChange(Number(e.target.value))}
            className="border border-gray-300 bg-customBlack-light text-customWhite-light rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300"
        >
            {departments.map((department) => (
                <option key={department.id} value={department.id}>
                    {department.name}
                </option>
            ))}
        </select>
    );
};

export default DepartmentSelector;
