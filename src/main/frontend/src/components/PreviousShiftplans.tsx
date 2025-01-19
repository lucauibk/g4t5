import React, { useEffect, useState } from "react";
import axios from "axios";

type Shift = {
    id: number;
    startDate: string;
    endDate: string;
};

type ShiftPlan = {
    id: number;
    weekStartDate: string;
    shifts: Shift[];
};

type Userx = {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
};

interface WeeklyShiftPlanViewProps {
    startDate: string; // Start date of the week in ISO format
    departmentId: number;
}

const WeeklyShiftPlanView: React.FC<WeeklyShiftPlanViewProps> = ({ startDate, departmentId }) => {
    const [shifts, setShifts] = useState<Shift[]>([]); // Filtered shifts for the week
    const [selectedShift, setSelectedShift] = useState<{ shift: Shift; users: Userx[] } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchShiftPlans = async () => {
            try {
                setLoading(true);
                const response = await axios.get<ShiftPlan[]>(`/api/shiftPlans/department/${departmentId}`);
                const shiftPlans = response.data;

                console.log("Fetched shift plans:", shiftPlans);

                // Find the shift plan for the requested week
                const selectedShiftPlan = shiftPlans.find(
                    (plan) => plan.weekStartDate === startDate
                );

                if (selectedShiftPlan) {
                    console.log("Selected shift plan:", selectedShiftPlan);
                    setShifts(selectedShiftPlan.shifts);
                } else {
                    console.warn("No shift plan found for the selected week.");
                    setShifts([]);
                }
            } catch (error) {
                console.error("Error fetching shift plans:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchShiftPlans();
    }, [startDate, departmentId]);

    const fetchShiftDetails = async (shiftId: number) => {
        try {
            const response = await axios.get<Userx[]>(`/api/shift/${shiftId}/users`);
            const shift = shifts.find((s) => s.id === shiftId);
            if (shift) {
                setSelectedShift({ shift, users: response.data });
            }
        } catch (error) {
            console.error("Error fetching shift details:", error);
        }
    };

    const renderGrid = () => {
        const grid = [];
        for (let day = 0; day < 7; day++) {
            const dayShifts = shifts.filter((shift) => {
                const shiftDate = new Date(shift.startDate);
                const currentDayStart = new Date(startDate);
                currentDayStart.setDate(currentDayStart.getDate() + day);

                return (
                    shiftDate.getDate() === currentDayStart.getDate() &&
                    shiftDate.getMonth() === currentDayStart.getMonth()
                );
            });

            const blocks = [];
            for (let hour = 0; hour < 24; hour += 4) {
                const blockStart = new Date(startDate);
                blockStart.setDate(blockStart.getDate() + day);
                blockStart.setHours(hour, 0, 0, 0);

                const blockEnd = new Date(blockStart);
                blockEnd.setHours(blockEnd.getHours() + 4);

                const shiftForBlock = dayShifts.find((shift) => {
                    const shiftStart = new Date(shift.startDate);
                    const shiftEnd = new Date(shift.endDate);

                    // Overlap logic
                    return shiftStart < blockEnd && shiftEnd > blockStart;
                });

                blocks.push(
                    <div
                        key={`${day}-${hour}`}
                        className={`h-16 w-24 flex items-center justify-center border ${
                            shiftForBlock ? "bg-blue-200 cursor-pointer" : "bg-gray-100"
                        }`}
                        onClick={() => shiftForBlock && fetchShiftDetails(shiftForBlock.id)}
                    >
                        {shiftForBlock ? `Shift ${hour}:00` : "Free"}
                    </div>
                );
            }

            grid.push(
                <div key={day} className="flex flex-col gap-1">
                    {blocks}
                </div>
            );
        }
        return grid;
    };

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-xl font-bold mb-4">Shift Plan for Week Starting {startDate}</h2>

            {loading ? (
                <p>Loading shifts...</p>
            ) : (
                <div className="grid grid-cols-7 gap-2">{renderGrid()}</div>
            )}

            {selectedShift && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-md max-w-md w-full">
                        <h3 className="text-lg font-bold">Shift Details</h3>
                        <p>
                            <strong>Start:</strong> {new Date(selectedShift.shift.startDate).toLocaleString()}
                        </p>
                        <p>
                            <strong>End:</strong> {new Date(selectedShift.shift.endDate).toLocaleString()}
                        </p>
                        <p className="mt-4 font-bold">Employees:</p>
                        <ul className="list-disc list-inside">
                            {selectedShift.users.map((user) => (
                                <li key={user.id}>
                                    {user.firstName} {user.lastName} ({user.username})
                                </li>
                            ))}
                        </ul>
                        <button
                            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                            onClick={() => setSelectedShift(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeeklyShiftPlanView;
