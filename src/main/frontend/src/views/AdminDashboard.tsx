import React from 'react';

//import '../styles/Homepage.css';
import NavbarComponent from "../components/NavbarComponent";
import Remember from "../components/Remember";
import NewestAbsenceList from "../components/NewestAbsenceList";
import AbsenceGraph from "../components/AbsenceGraph";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import {getUpdatedDummyDepartments} from "../dummy/dummyDepartment";
import EmployeeStatusCards from "../components/EmployeeStatusCards";
import ShiftplanDisplay from "../components/ShiftplanDisplay"; // CSS for styling

import {ShiftPlan, ShiftPlanStatus} from "../DTO/ShiftPlan";
import {generateDummyShifts} from "../dummy/DummyShift";
import DaysOverview from "../components/DaysOverview";

const AdminDashboard: React.FC = () => {
    const handleShowFooter = (show: boolean) => {
        // Logic to show or hide footer
    };
    const {currentUser} = useUser();
    const departments = getUpdatedDummyDepartments();
    // Dummy-Daten generieren
    const weekStartDate = '2023-12-04';
    const shiftPlanId = 1;

// Erstelle einen Dummy ShiftPlan
    const shiftPlan = new ShiftPlan({
        id: shiftPlanId,
        departmentId: 101, // Beispielabteilung
        status: [ShiftPlanStatus.DRAFT],
        shifts: [], // Dies wird mit den IDs der Dummy-Shifts gefüllt
        weekStartDate: weekStartDate,
    });

// Generiere Dummy-Schichten und füge sie dem ShiftPlan hinzu
    const shifts = generateDummyShifts(weekStartDate, shiftPlanId);
    shiftPlan.shifts = shifts.map(shift => shift.id!);

    return (
        <div  >
            {/* Navigation Bar */}
            <NavbarComponent />

            {/* Main App Container */}
            <div className="h-screen bg-customWhite-middle">
                <div className="h-[40%] ">
                    <Remember
                        onMount={() => handleShowFooter(true)}
                        onUnmount={() => handleShowFooter(false)}
                        currentUser={currentUser}
                        departments={departments}

                    />
                </div>
                <div className="h-screen bg-customWhite-middle">
                    <DaysOverview/>
                </div>
                <div className="">Element 3</div>

            </div>

        </div>
    );
};

export default AdminDashboard;
