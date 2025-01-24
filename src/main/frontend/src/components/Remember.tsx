import React, { useEffect } from "react";

import AbsenceGraph from "./AbsenceGraph";
import NewestAbsenceList from "./NewestAbsenceList";
import { Department } from "../DTO/Department";


const Remember: React.FC<{
    onMount?: () => void;
    onUnmount?: () => void;
    currentUser: any;
    departments: Department[];
}> = ({ onMount, onUnmount, currentUser, departments }) => {
    useEffect(() => {
        onMount?.();
        return () => {
            onUnmount?.();
        };
    }, [onMount, onUnmount]);

    const monitoredDepartments = departments.filter(
        (department) => department.managerId === currentUser?.id
    );
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 mt-10 ml-10 ">
            {/* Linke Liste */}
            <div className="rounded-lg bg-customBlack-light shadow-custom-white mr-10">
                <NewestAbsenceList />
            </div>

            {/* Diagramm */}
            <div className="overflow-auto hide-scrollbar   rounded-lg shadow-2xl   flex  justify-center items-center bg-customBlack-light shadow-custom-white p-20 mr-10">
                <AbsenceGraph />
            </div>

            <div className=" overflow-auto hide-scrollbar pt-10  rounded-lg shadow-2xl  p-6 bg-customBlack-light shadow-custom-white p-20 mr-10">
                <h2 className="welcome-text">
                    Welcome Back, {currentUser?.firstName}!
                </h2>
                <h1>Monitored Departments</h1>
                {monitoredDepartments.length === 0 ? (
                    <p>No departments to monitor.</p>
                ) : (
                    <ul>
                        {monitoredDepartments.map((department) => (
                            <li key={department.id}>
                                <strong>{department.name}</strong>
                                <p>Employees: {department.employeeIds.length}</p>
                                <p>Shift Plans: {department.shiftPlanIds.length}</p>
                            </li>
                        ))}
                    </ul>
                )}
                <div className="roles-list">
                    <h2>Roles:</h2>
                    {currentUser?.roles.map((role: string, index: number) => (
                        <div key={index} className="role-item">
                            <p>{role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Remember;
