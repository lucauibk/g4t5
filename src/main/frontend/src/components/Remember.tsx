import React, {useEffect} from "react";

import {useUser} from "../Contexts/AuthenticatedUserContext";
//import "../styles/Remember.css"
import {rolesBodyTemplate} from "../utilities/rolesBodyTemplate";
import {UserDTO} from "../DTO/Userx";
import DashGraph from "./DashGraph";
import AbsenceGraph from "./AbsenceGraph";
import NewestAbsenceList from "./NewestAbsenceList";
import {Department} from "../DTO/Department";
import {generateDummyShifts} from "../dummy/DummyShift";
import GridLayout from "./GridLayout";
import Alle from "./Alle";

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


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4 h-[100%] bg-blue p-4">
            {/* Linke Liste */}
            <div className="overflow-auto hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6">

                <NewestAbsenceList/>
            </div>

            {/* Diagramm */}
            <div className="overflow-auto hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6">
                <AbsenceGraph/>
                {/* Block unter dem Diagramm */}


                {/* Rechte Info-Box */}
                <div className="">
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


            <div className=" overflow-auto hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6">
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