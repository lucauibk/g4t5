import React from "react";
import {useShiftPlanData} from "../services/ShiftplanService";
 // Dein Hook für Datenzugriff

interface ShiftPlanViewProps {
    startDate: string; // Startdatum der Woche
    departmentId: number;
}

const ShiftPlanTable: React.FC<ShiftPlanViewProps> = ({ startDate, departmentId }) => {
    const { shiftPlans, users, absences, loading } = useShiftPlanData(departmentId, startDate);

    // Funktion zur Anzeige der Wochentage
    const getDayNames = (startDate: string): string[] => {
        const days = [];
        const start = new Date(startDate);
        for (let i = 0; i < 7; i++) {
            const day = new Date(start);
            day.setDate(start.getDate() + i);
            days.push(day.toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit" }));
        }
        return days;
    };

    // Funktion zur Darstellung der Tabelle
    const renderGrid = () => {
        const selectedPlan = shiftPlans.find((plan) => plan.weekStartDate === startDate);
        console.log(selectedPlan)
        if (!selectedPlan) {
            return <p className="text-gray-500">Keine Schichtpläne für die gewählte Woche.</p>;
        }

        const dayNames = getDayNames(startDate);

        return (
            <table className="min-w-max table-auto border-collapse border border-gray-300 w-full text-sm text-left">
                <thead>
                <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">Mitarbeiter</th>
                    {dayNames.map((day, index) => (
                        <th key={index} className="border border-gray-300 px-4 py-2">{day}</th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td className="border border-gray-300 px-4 py-2">
                            {user.firstName} {user.lastName}
                        </td>
                        {dayNames.map((_, dayIndex) => {
                            const dayStart = new Date(startDate);
                            dayStart.setDate(dayStart.getDate() + dayIndex);

                            const shiftsForDay = selectedPlan.shifts.filter((shift) => {
                                const shiftStart = new Date(shift.startDate);
                                return (
                                    shiftStart.getDate() === dayStart.getDate() &&
                                    shiftStart.getMonth() === dayStart.getMonth() &&
                                    shift.users.some((u) => u.id === user.id)
                                );
                            });

                            const absenceForDay = absences.find((absence) => {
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
                                <td key={dayIndex} className="border border-gray-300 px-4 py-2">
                                    {absenceForDay ? (
                                        <div className="bg-red-200 text-red-900 p-1 rounded mb-1">
                                            <span className="font-bold">Abwesend</span>
                                        </div>
                                    ) : shiftsForDay.length > 0 ? (
                                        shiftsForDay.map((shift) => (
                                            <div key={shift.id} className="bg-blue-200 text-blue-900 p-1 rounded mb-1">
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
                                        <span className="text-gray-500">Frei</span>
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

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Schichtplan für die Woche ab {startDate}</h2>
            {loading ? (
                <p>Loading...</p>
            ) : (
                // Wichtig für Responsiveness: overflow-x-auto
                <div className="overflow-x-auto">
                    {renderGrid()}
                </div>
            )}
        </div>
    );
};

export default ShiftPlanTable;
