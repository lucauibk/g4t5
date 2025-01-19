import React, { useEffect, useState } from "react";
import axios from "axios";
import { Shift } from "../DTO/Shift";
import { ShiftPlan } from "../DTO/ShiftPlan";
import { Userx, UserDTO } from "../DTO/Userx";

interface Props {
    date: string;
}

const ShiftsonDay: React.FC<Props> = ({ date }) => {
    const [shiftsByDepartment, setShiftsByDepartment] = useState<
        Record<string, Shift[]>
    >({});
    const [users, setUsers] = useState<Userx[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadShifts() {
            try {
                const shiftsResponse = await axios.get<Shift[]>("/api/shift");
                const shiftsData = shiftsResponse.data;

                const shiftPlansResponse = await axios.get<ShiftPlan[]>(
                    "/api/shiftPlans"
                );
                const shiftPlansData = shiftPlansResponse.data;

                const filteredShifts = shiftsData.filter(
                    (shift) =>
                        new Date(shift.startDate).toDateString() ===
                        new Date(date).toDateString()
                );

                const departmentMap = shiftPlansData.reduce<Record<number, string>>(
                    (acc, plan) => {
                        acc[plan.id!] = `Department ${plan.departmentId}`;
                        return acc;
                    },
                    {}
                );

                const groupedShifts: Record<string, Shift[]> = filteredShifts.reduce<
                    Record<string, Shift[]>
                >((acc, shift) => {
                    const departmentName =
                        departmentMap[shift.shiftPlanId] || "Unknown Department";
                    if (!acc[departmentName]) {
                        acc[departmentName] = [];
                    }
                    acc[departmentName].push(shift);
                    return acc;
                }, {});

                setShiftsByDepartment(groupedShifts);

                const usersResponse = await axios.get<Userx[]>("/api/users");
                const usersData = usersResponse.data.map((user) =>
                    new Userx({
                        ...user,
                        password: "", // Standardwert für Passwort
                        occupied: Array.isArray(user.occupied) ? user.occupied : [],
                    })
                );
                setUsers(usersData);
            } catch (err) {
                console.error("Error fetching shifts, shift plans, or users:", err);
                setError("Failed to load shifts, shift plans, or users");
            }
        }

        loadShifts();
    }, [date]);

    const handleDrop = async (
        event: React.DragEvent<HTMLDivElement>,
        shiftId: number
    ) => {
        event.preventDefault();
        const userData = event.dataTransfer.getData("application/json");
        const user: Userx = Userx.fromJSON(JSON.parse(userData));

        try {
            await axios.post(`/api/shift/${shiftId}/assign/${user.id}`);
            await axios.post(`/api/user/occupied/${user.id}`, { date });

            setUsers((prevUsers) =>
                prevUsers
                    .map((u) =>
                        u.id === user.id
                            ? new Userx({
                                ...u.toJSON(),
                                password: "", // Standardwert für Passwort
                                occupied: [
                                    ...(u.occupied || []),
                                    new Date(date).toISOString(),
                                ],
                            })
                            : u
                    )
                    .filter((u) => u.id !== user.id) // Entferne den Benutzer aus der Liste freier Benutzer
            );

            console.log(`User ${user.fullName} assigned to Shift ID ${shiftId}`);
            alert(`User ${user.fullName} successfully assigned to Shift ID ${shiftId}`);
        } catch (error) {
            console.error("Error assigning user to shift:", error);
            alert(`Failed to assign ${user.fullName} to Shift ID ${shiftId}`);
        }
    };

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
