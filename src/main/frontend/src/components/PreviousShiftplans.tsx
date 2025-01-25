import React, { useState } from "react";
import { useShiftPlanData } from "../services/ShiftplanService";
import { ShiftPlan, ShiftPlanStatus } from "../DTO/ShiftPlan";
import { Shift } from "../DTO/Shift";
import { Absence } from "../DTO/Absence";
import { useNotification } from "../Contexts/NotificationContext";

interface ShiftPlanViewProps {
    startDate: string; // Start date of the week
    departmentId: number;
    onSelectOldPlan?: (shiftPlanId: number) => void; // Optional callback to "select" this plan
}

/**
 * ShiftPlanTable component
 *
 * This component renders a table displaying shift plans for a given week and department.
 * It allows filtering by shift plan status and provides an option to select a shift plan.
 *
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

    const possibleStatuses = ["IN_DRAFT", "PUBLISHED", "DEACTIVATED"];

    /**
     * Helper function to get day names for the current 7-day week
     *
     * @param {string} startStr - The start date string
     * @returns {string[]} An array of day names
     */
    const getDayNames = (startStr: string): string[] => {
        const days: string[] = [];
        const start = new Date(startStr);
        for (let i = 0; i < 7; i++) {
            const day = new Date(start);
            day.setDate(start.getDate() + i);
            days.push(
                day.toLocaleDateString("de-DE", {
                    weekday: "long",
                    day: "2-digit",
                    month: "2-digit",
                })
            );
        }
        return days;
    };

    /**
     * Renders the shift plan in a table
     *
     * @param {ShiftPlan} plan - The shift plan to render
     * @returns {JSX.Element} The rendered table
     */
    const renderGrid = (plan: ShiftPlan) => {
        const dayNames = getDayNames(startDate);

        return (
            <table className="min-w-max w-full table-auto border-collapse border border-customBlack-light text-sm">
                <thead>
                    <tr className="bg-customBlack-light text-white">
                        <th className="border border-customBlack-dark px-4 py-2">Mitarbeiter</th>
                        {dayNames.map((day, index) => (
                            <th key={index} className="border border-customBlack-dark px-4 py-2">
                                {day}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, rowIndex) => (
                        <tr key={user.id}>
                            <td className="border border-customBlack-dark px-4 py-2 text-white">
                                {user.firstName} {user.lastName}
                            </td>
                            {dayNames.map((_, dayIndex) => {
                                const dayStart = new Date(startDate);
                                dayStart.setDate(dayStart.getDate() + dayIndex);

                                const shiftsForDay = plan.shifts.filter((shift: Shift) => {
                                    const shiftStart = new Date(shift.startDate);
                                    return (
                                        shiftStart.getDate() === dayStart.getDate() &&
                                        shiftStart.getMonth() === dayStart.getMonth() &&
                                        shift.users.some((u) => u.id === user.id)
                                    );
                                });

                                const absenceForDay = absences.find((absence: Absence) => {
                                    const absenceStart = new Date(absence.startDateTime);
                                    const absenceEnd = new Date(absence.endDateTime);
                                    const absenceStartDate = absenceStart.toISOString().split("T")[0];
                                    const absenceEndDate = absenceEnd.toISOString().split("T")[0];
                                    const currentDay = dayStart.toISOString().split("T")[0];

                                    return (
                                        absence.userId === user.id &&
                                        currentDay >= absenceStartDate &&
                                        currentDay <= absenceEndDate
                                    );
                                });

                                return (
                                    <td key={dayIndex} className="border border-customBlack-dark px-5 py-10 text-white">
                                        {absenceForDay ? (
                                            <div className="bg-red-500/20 text-red-300 p-1 rounded mb-1">
                                                <span className="font-bold">Abwesend</span>
                                            </div>
                                        ) : shiftsForDay.length > 0 ? (
                                            shiftsForDay.map((shift) => (
                                                <div
                                                    key={shift.id}
                                                    className="bg-blue-500/20 text-blue-200 p-1 rounded mb-1"
                                                >
                                                    {new Date(shift.startDate).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}{" "}
                                                    -{" "}
                                                    {new Date(shift.endDate).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </div>
                                            ))
                                        ) : (
                                            <span className="text-gray-400">Frei</span>
                                        )}
                                    </td>
                                );
                            })}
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

            {onSelectOldPlan && (
                <div className="group mr-2 mb-10 mt-10">
                    <button
                        onClick={() => {
                            onSelectOldPlan(selectedPlan.id!);
                            showNotification("Shiftplan has been selected", "success");
                        }}
                        className="btn-fancy"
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