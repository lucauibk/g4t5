// src/components/PreviousShiftplans.tsx

import React, { useState, useMemo } from "react";
import { useShiftPlanData } from "../services/ShiftplanService";
import { ShiftPlan, ShiftPlanStatus } from "../DTO/ShiftPlan";
import { Shift } from "../DTO/Shift";
import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx"; // Korrekt importiert
import { useNotification } from "../Contexts/NotificationContext";
import dayjs, { Dayjs } from "dayjs"; // Import von Dayjs

interface ShiftPlanViewProps {
    startDate: string; // Startdatum der Woche
    departmentId: number;
    onSelectOldPlan?: (shiftPlanId: number) => void; // Optionaler Callback zum Auswählen eines Plans
}

interface ShiftCellProps {
    user: Userx;
    dayIndex: number;
    startDate: string;
    plan: ShiftPlan;
    absences: Absence[];
}

/**
 * ShiftCell-Komponente
 *
 * Diese Komponente rendert eine Tabellenzelle mit Schicht- oder Abwesenheitsinformationen für einen Benutzer an einem bestimmten Tag.
 */
const ShiftCell: React.FC<ShiftCellProps> = ({ user, dayIndex, startDate, plan, absences }) => {
    const dayStart = dayjs(startDate).add(dayIndex, 'day');

    const shiftsForDay = useMemo(() => plan.shifts.filter((shift: Shift) => {
        const shiftStart = dayjs(shift.startDate);
        return (
            shiftStart.isSame(dayStart, "day") &&
            shift.users.some((u) => u.id === user.id)
        );
    }), [plan.shifts, dayStart, user.id]);

    const absenceForDay = useMemo(() => absences.find((absence: Absence) => {
        const absenceStart = dayjs(absence.startDateTime);
        const absenceEnd = dayjs(absence.endDateTime);
        const currentDay = dayStart.format("YYYY-MM-DD");

        return (
            absence.userId === user.id &&
            currentDay >= absenceStart.format("YYYY-MM-DD") &&
            currentDay <= absenceEnd.format("YYYY-MM-DD")
        );
    }), [absences, dayStart, user.id]);

    if (absenceForDay) {
        return (
            <td className="border border-customBlack-dark px-5 py-10 text-white">
                <div className="bg-red-500/20 text-red-300 p-1 rounded mb-1">
                    <span className="font-bold">Abwesend</span>
                </div>
            </td>
        );
    }

    if (shiftsForDay.length > 0) {
        return (
            <td className="border border-customBlack-dark px-5 py-10 text-white">
                {shiftsForDay.map((shift) => (
                    <div
                        key={shift.id}
                        className="bg-blue-500/20 text-blue-200 p-1 rounded mb-1"
                    >
                        {dayjs(shift.startDate).format("HH:mm")} - {dayjs(shift.endDate).format("HH:mm")}
                    </div>
                ))}
            </td>
        );
    }

    return (
        <td className="border border-customBlack-dark px-5 py-10 text-white">
            <span className="text-gray-400">Frei</span>
        </td>
    );
};

/**
 * ShiftPlanTable-Komponente
 *
 * Diese Komponente rendert eine Tabelle mit Schichtplänen für eine gegebene Woche und Abteilung.
 * Sie ermöglicht das Filtern nach Schichtplanstatus und bietet eine Option zum Auswählen eines Schichtplans.
 */
const ShiftPlanTable: React.FC<ShiftPlanViewProps> = ({
                                                          startDate,
                                                          departmentId,
                                                          onSelectOldPlan,
                                                      }) => {
    const { shiftPlans, users, absences, loading } = useShiftPlanData(departmentId, startDate);
    const { showNotification } = useNotification();
    const [selectedStatus, setSelectedStatus] = useState<ShiftPlanStatus>(
        ShiftPlanStatus.IN_DRAFT
    );

    const possibleStatuses: ShiftPlanStatus[] = [
        ShiftPlanStatus.IN_DRAFT,
        ShiftPlanStatus.PUBLISHED,
        ShiftPlanStatus.DEACTIVATED,
    ];

    /**
     * Hilfsfunktion, um die Wochentage für die aktuelle 7-Tage-Woche zu erhalten
     *
     * @param {string} startStr - Das Startdatum als String
     * @returns {string[]} Ein Array von Wochentagsnamen
     */
    const getDayNames = (startStr: string): string[] => {
        const days: string[] = [];
        const start = dayjs(startStr);
        for (let i = 0; i < 7; i++) {
            const day = start.add(i, 'day');
            days.push(
                day.format("dddd, DD.MM.")
            );
        }
        return days;
    };

    const dayNames = useMemo(() => getDayNames(startDate), [startDate]);

    /**
     * Rendert den Schichtplan in einer Tabelle
     *
     * @param {ShiftPlan} plan - Der zu rendernde Schichtplan
     * @returns {JSX.Element} Die gerenderte Tabelle
     */
    const renderGrid = (plan: ShiftPlan) => {
        return (
            <table className="min-w-max w-full table-auto border-collapse border border-customBlack-light text-sm">
                <thead>
                <tr className="bg-customBlack-light text-white">
                    <th className="border border-customBlack-dark px-4 py-2">Mitarbeiter</th>
                    {dayNames.map((day) => (
                        <th key={day} className="border border-customBlack-dark px-4 py-2">
                            {day}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td className="border border-customBlack-dark px-4 py-2 text-white">
                            {user.firstName} {user.lastName}
                        </td>
                        {dayNames.map((_, dayIndex) => (
                            <ShiftCell
                                key={`${user.id}-${dayIndex}`}
                                user={user}
                                dayIndex={dayIndex}
                                startDate={startDate}
                                plan={plan}
                                absences={absences}
                            />
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        );
    };

    if (loading) {
        return (
            <div className="p-4 bg-customBlack-light text-customWhite-light rounded shadow">
                <p>Loading...</p>
            </div>
        );
    }

    const filteredPlans = shiftPlans.filter((plan) => {
        if (plan.weekStartDate !== startDate) return false;

        const planStatus = Array.isArray(plan.status)
            ? plan.status
            : [plan.status];

        return planStatus.includes(selectedStatus);
    });

    if (!filteredPlans.length) {
        return (
            <div className="p-4 bg-customBlack-light text-customWhite-light rounded shadow">
                <div className="flex items-center space-x-4 mb-4">
                    <label className="font-semibold text-white">Wähle Status:</label>
                    <select
                        value={selectedStatus}
                        onChange={(e) => {
                            setSelectedStatus(e.target.value as ShiftPlanStatus);
                        }}
                        className="border border-gray-600 rounded-md p-2 bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors duration-300"
                    >
                        {possibleStatuses.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>
                <p className="text-gray-400">
                    Keine Schichtpläne für die gewählte Woche und den Status "{selectedStatus}".
                </p>
            </div>
        );
    }

    const selectedPlan = filteredPlans[0];

    return (
        <div className="p-4 bg-customBlack-light text-customWhite-light rounded shadow">
            <div className="flex items-center space-x-4 mb-4">
                <h2 className="text-xl font-bold">Status-Filtern:</h2>
                <select
                    value={selectedStatus}
                    onChange={(e) => {
                        setSelectedStatus(e.target.value as ShiftPlanStatus);
                    }}
                    className="border border-gray-600 rounded-md p-2 bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors duration-300"
                >
                    {possibleStatuses.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>
            </div>

            <h2 className="text-xl font-bold mb-4">
                Schichtplan für die Woche ab {startDate} (Plan ID: {selectedPlan.id}, Status:{" "}
                {Array.isArray(selectedPlan.status)
                    ? selectedPlan.status.join(", ")
                    : selectedPlan.status}
                )
            </h2>

            {onSelectOldPlan && selectedPlan.id !== undefined && (
                <div className="group mr-2 mb-10 mt-10">
                    <button
                        onClick={() => {
                            onSelectOldPlan(selectedPlan.id!);
                            showNotification("Shiftplan has been selected", "success");
                        }}
                        className="btn-fancy "
                    >
                        <span className="btn-fancy-content">Select this Plan</span>
                    </button>
                </div>
            )}

            <div className="overflow-x-auto">{renderGrid(selectedPlan)}</div>
        </div>
    );
};

export default ShiftPlanTable;
