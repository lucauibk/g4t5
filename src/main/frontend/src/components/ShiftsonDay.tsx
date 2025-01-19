import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Shift } from "../DTO/Shift";
import { ShiftPlan } from "../DTO/ShiftPlan";
import { Userx } from "../DTO/Userx";

interface Props {
    date: string;                  // "YYYY-MM-DD" oder beliebiges Datum
    onDropSuccess?: () => void;    // Callback, um im Parent den Graph zu aktualisieren
}

const ShiftsonDay: React.FC<Props> = ({ date, onDropSuccess }) => {
    const [shiftsByDepartment, setShiftsByDepartment] =
        useState<Record<string, Shift[]>>({});
    const [error, setError] = useState<string | null>(null);

    // Shifts laden und gruppieren
    const loadShifts = useCallback(async () => {
        try {
            const shiftsResponse = await axios.get<Shift[]>("/api/shift");
            const shiftsData = shiftsResponse.data;

            const shiftPlansResponse = await axios.get<ShiftPlan[]>("/api/shiftPlans");
            const shiftPlansData = shiftPlansResponse.data;

            // Nur das ausgewählte Datum
            const targetDateOnly = new Date(date).toISOString().split("T")[0];

            // Shifts auf dieses Datum filtern
            // Falls shift.startDate ein vollständiges Datum ist (z.B. "2025-01-19T08:00:00"),
            // nehmen wir die .split("T")[0], um nur YYYY-MM-DD zu vergleichen.
            const filteredShifts = shiftsData.filter((shift) => {
                const shiftDate = new Date(shift.startDate).toISOString().split("T")[0];
                return shiftDate === targetDateOnly;
            });

            // Departments zuordnen (z.B. plan.id => "Department 3")
            const departmentMap = shiftPlansData.reduce<Record<number, string>>(
                (acc, plan) => {
                    acc[plan.id!] = `Department ${plan.departmentId}`;
                    return acc;
                },
                {}
            );

            // Shifts nach Department gruppieren
            const groupedShifts: Record<string, Shift[]> = filteredShifts.reduce<Record<string, Shift[]>>(
                (acc, shift) => {
                    const departmentName =
                        departmentMap[shift.shiftPlanId] || "Unknown Department";
                    if (!acc[departmentName]) {
                        acc[departmentName] = [];
                    }
                    acc[departmentName].push(shift);
                    return acc;
                },
                {} // ← Startwert ist ein leeres Objekt, aber dank Generics weiß TS, dass es Record<string, Shift[]> ist
            );

            setShiftsByDepartment(groupedShifts);
        } catch (err) {
            console.error("Error fetching shifts:", err);
            setError("Failed to load shifts");
        }
    }, [date]);

    // Beim ersten Rendern oder wenn sich das Datum ändert, Shifts laden
    useEffect(() => {
        loadShifts();
    }, [loadShifts]);

    // Drop-Event
    const handleDrop = async (
        event: React.DragEvent<HTMLDivElement>,
        shiftId: number
    ) => {
        event.preventDefault();
        const userData = event.dataTransfer.getData("application/json");
        const user: Userx = Userx.fromJSON(JSON.parse(userData));

        try {
            // 1) User dem Shift zuweisen (Backend z.B. /shift/12/assign/5)
            await axios.post(`/api/shift/${shiftId}/assign/${user.id}`);

            // 2) User in seiner "occupied"-Liste für dieses Datum eintragen
            const dateOnly = new Date(date).toISOString().split("T")[0];
            console.log(dateOnly)
            await axios.post(`/api/users/occupied/${user.id}`, dateOnly, {
                headers: {
                    "Content-Type": "text/plain",
                },
            });

            // 3) Lokal die Shifts neu laden (damit wir sehen, wer jetzt belegt ist)
            await loadShifts();

            // 4) Den Parent (DateStatusDoughnutGraph) benachrichtigen,
            //    damit der Graph & freie User neu geladen werden
            if (onDropSuccess) {
                onDropSuccess();
            }

            console.log(`User ${user.fullName} assigned to Shift ID ${shiftId}`);
            alert(`User ${user.fullName} successfully assigned to Shift ID ${shiftId}`);
        } catch (error) {
            console.error("Error assigning user to shift:", error);
            alert(`Failed to assign ${user.fullName} to Shift ID ${shiftId}`);
        }
    };

    // DragOver erlauben
    const allowDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    return (
        <div>
            <h3 className="text-xl font-semibold mb-4">
                Shifts on {new Date(date).toDateString()}
            </h3>
            {Object.keys(shiftsByDepartment).length > 0 ? (
                Object.entries(shiftsByDepartment).map(([department, shifts]) => (
                    <div key={department} className="mb-6">
                        <h4 className="text-lg font-bold mb-2">{department}</h4>
                        <div className="grid grid-cols-1 gap-4">
                            {shifts.map((shift) => (
                                <div
                                    key={shift.id}
                                    className="border border-gray-300 rounded-lg p-4 shadow-md bg-white"
                                    onDrop={(event) => handleDrop(event, shift.id!)}
                                    onDragOver={allowDrop}
                                >
                                    <p>
                                        <span className="font-bold">Time:</span>{" "}
                                        {new Date(shift.startDate).toLocaleTimeString()} -{" "}
                                        {new Date(shift.endDate).toLocaleTimeString()}
                                    </p>
                                    <p>
                                        <span className="font-bold">Shift ID:</span> {shift.id}
                                    </p>
                                    <div className="mt-2 bg-gray-100 p-2 rounded">
                                        <p className="text-gray-500 text-sm">Drop a user here</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-gray-600">No shifts available for this date.</p>
            )}
        </div>
    );
};

export default ShiftsonDay;
