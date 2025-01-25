import React, { useState, useEffect } from "react";
import axios from "axios";

import ShiftList from "./ShiftList";
import { Shift } from "../DTO/Shift";
import {ShiftPlan, ShiftPlanStatus} from "../DTO/ShiftPlan";

import { fetchShifts } from "../utilities/ShiftCrud";
import { fetchShiftPlans } from "../utilities/ShitplanCRUD";
import { filterShiftsByDate, groupShiftsByDepartment } from "../utilities/ShiftUtils";
import { useDragAndDrop } from "../CustomHooks/useDragAndDrop";

import { useUser } from "../Contexts/AuthenticatedUserContext";
import {UserxRole} from "../DTO/Userx";

interface Props {
    date: string;
    onDropSuccess?: () => void;
}

const ShiftsonDay: React.FC<Props> = ({ date, onDropSuccess }) => {
    const [shiftsByDepartment, setShiftsByDepartment] = useState<Record<string, Shift[]>>({});
    const { handleDrop, allowDrop } = useDragAndDrop(() => loadShifts(), onDropSuccess);

    // Manager info
    const { currentUser } = useUser();

    /**
     * Loads only the shifts that belong to:
     *  1) The manager's departments
     *  2) ShiftPlans with status IN_DRAFT
     * then filters by the given date and groups them by department.
     */
    const loadShifts = async () => {
        try {
            if (!currentUser?.id) return;

            // 1) Hol alle Abteilungen des Managers
            const { data: managerDepartments } = await axios.get(`/api/department/manager/${currentUser.id}`);
            const managerDepartmentIds = managerDepartments.map((dep: any) => dep.id);

            // 2) Fetch alle Shift-Pläne und filtere:
            //    - Nur die, die zum Manager gehören
            //    - Nur die, die den Status "IN_DRAFT" haben
            const allShiftPlans: ShiftPlan[] = await fetchShiftPlans();
            const relevantShiftPlans = allShiftPlans.filter((plan) => {
                // Prüfen, ob plan.departmentId eine Manager-Abteilung ist
                const belongsToManager = managerDepartmentIds.includes(plan.departmentId);

                // Prüfen, ob Status "IN_DRAFT" ist
                // (Manche Implementierungen haben z.B. plan.status als Array, andere als string)
                // Hier nehmen wir an, es ist ein string oder ein Array, das "IN_DRAFT" enthalten kann
                const isInDraft = Array.isArray(plan.status)
                    ? plan.status.includes(ShiftPlanStatus.IN_DRAFT)
                    : plan.status === "IN_DRAFT";

                return belongsToManager && isInDraft;
            });

            // IDs dieser Shift-Pläne
            const relevantPlanIds = relevantShiftPlans.map((p) => p.id);

            // 3) Fetch alle Shifts und filter nach Datum + relevanten Plan-IDs
            const allShifts: Shift[] = await fetchShifts();
            const filteredByDate = filterShiftsByDate(allShifts, date);
            const managerRelevantShifts = filteredByDate.filter((shift) =>
                relevantPlanIds.includes(shift.shiftPlanId)
            );

            // 4) Group them by department name
            const grouped = groupShiftsByDepartment(managerRelevantShifts, relevantShiftPlans);
            setShiftsByDepartment(grouped);

        } catch (error) {
            console.error("Error loading shifts for manager: ", error);
        }
    };

    useEffect(() => {
        loadShifts();
    }, [date, currentUser]);

    return (
        <div>
            <h3 className="text-xl font-semibold text-customWhite-light mt-10 mb-4">
                Shifts on {new Date(date).toDateString()}
            </h3>

            {Object.keys(shiftsByDepartment).length > 0 ? (
                Object.entries(shiftsByDepartment).map(([department, shifts]) => (
                    <ShiftList
                        key={department}
                        department={department}
                        shifts={shifts}
                        onDrop={(event, shiftId) => handleDrop(event, shiftId, date)}
                        onDragOver={allowDrop}
                    />
                ))
            ) : (
                <p className="text-red-800 text-xl">No shifts available for this date.</p>
            )}
        </div>
    );
};

export default ShiftsonDay;
