import React, {useEffect} from "react";

import {useUser} from "../Contexts/AuthenticatedUserContext";
import "../styles/Remember.css"
import {rolesBodyTemplate} from "../utilities/rolesBodyTemplate";
import {UserDTO} from "../DTO/Userx";
import DashGraph from "./DashGraph";
import AvailabilityGraph from "./AvailabilityGraph";
import NewestAvailabilityList from "./NewestAvailabilityList";
import {Department} from "../DTO/Department";
import {generateDummyShifts} from "../dummy/DummyShift";

const Remember: React.FC<{ onMount?: () => void; onUnmount?: () => void ;currentUser: any; departments: Department[]}> = ({ onMount, onUnmount,currentUser, departments }) => {
    useEffect(() => {
        onMount?.();
        return () => {
            onUnmount?.();
        };
    }, [onMount, onUnmount]);
    const weekStartDate = '2023-12-04'; // Monday of the desired week
    const shiftPlanId = 1;

    const dummyShifts = generateDummyShifts(weekStartDate, shiftPlanId);

// Log the dummy shifts
    console.log(dummyShifts.map(shift => shift.toJSON()));


    //const isAdmin = currentUser?.roles.some((role: string) => role.toLowerCase() === 'admin');
    const monitoredDepartments = departments.filter(department => department.managerId === currentUser?.id);
    return (
        <div className="remember-container">
            {/* Linke Liste */}
            <div className="list-section">
                <NewestAvailabilityList/>
            </div>

            {/* Diagramm */}
            <div className="graph-section">
                <AvailabilityGraph/>
                {/* Block unter dem Diagramm */}


                {/* Rechte Info-Box */}
                <div className="info-section">
                    <h1 className="welcome-text">Welcome Back, {currentUser?.firstName}!</h1>
                    <div className="roles-list">
                        {currentUser?.roles.map((role: string, index: number) => (
                            <div key={index} className="role-item">
                                <p>{role}</p>
                            </div>
                        ))}
                    </div>
                    <p>{currentUser?.id}</p>
                </div>
            </div>
            <div className="monitored-departments">
                <h2>Monitored Departments</h2>
                {monitoredDepartments.length === 0 ? (
                    <p>No departments to monitor.</p>
                ) : (
                    <ul>
                        {monitoredDepartments.map(department => (
                            <li key={department.id}>
                                <strong>{department.name}</strong>
                                <p>Employees: {department.employeeIds.length}</p>
                                <p>Shift Plans: {department.shiftPlanIds.length}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Remember;