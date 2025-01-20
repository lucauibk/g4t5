import React, { useState, useEffect } from "react";

import axios from "axios";
import PreviousShiftplans from "../components/PreviousShiftplans";
import NavbarComponent from "../components/NavbarComponent";

const CreateShiftPlan: React.FC = () => {
    const [startDate, setStartDate] = useState("2023-01-01");
    const [departmentId, setDepartmentId] = useState<number | null>(null);
    const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
    const [status, setStatus] = useState("PUBLISHED");
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [shiftPlanId, setShiftPlanId] = useState<number | null>(null);
    const [shiftStartDate, setShiftStartDate] = useState("2025-01-20T08:00:00");
    const [shiftEndDate, setShiftEndDate] = useState("2025-01-20T16:00:00");

    useEffect(() => {
        // Fetch departments from API
        const fetchDepartments = async () => {
            try {
                const response = await axios.get<{ id: number; name: string }[]>("http://localhost:8080/api/department");
                setDepartments(response.data);
                if (response.data.length > 0) {
                    setDepartmentId(response.data[0].id); // Set default department
                }
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        };

        fetchDepartments();
    }, []);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStartDate(e.target.value);
    };

    const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setDepartmentId(Number(e.target.value));
    };

    const createShiftPlan = async () => {
        if (!departmentId || !startDate) {
            alert("Bitte Abteilung und Startdatum auswählen.");
            return;
        }

        setLoading(true);
        setSuccessMessage(null);

        try {
            const requestBody = {
                departmentId,
                status: [status],
                shifts: [],
                weekStartDate: startDate,
            };

            await axios.post("http://localhost:8080/api/shiftPlans", requestBody, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            setSuccessMessage("Schichtplan erfolgreich erstellt!");
        } catch (error) {
            console.error("Error creating shift plan:", error);
            alert("Fehler beim Erstellen des Schichtplans.");
        } finally {
            setLoading(false);
        }
    };

    const createShift = async () => {
        if (!shiftStartDate || !shiftEndDate) {
            alert("Bitte Start- und Endzeit für die Schicht angeben.");
            return;
        }

        try {
            const requestBody = {
                shiftPlanId,
                users: [],
                startDate: shiftStartDate,
                endDate: shiftEndDate,
            };

            await axios.post("http://localhost:8080/api/shift", requestBody, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            setSuccessMessage("Schicht erfolgreich erstellt!");
        } catch (error) {
            console.error("Error creating shift:", error);
            alert("Fehler beim Erstellen der Schicht.");
        }
    };

    const addShiftToPlan = async () => {
        if (!shiftPlanId || !shiftStartDate || !shiftEndDate) {
            alert("Bitte einen Schichtplan und die Schichtdetails auswählen.");
            return;
        }

        try {

            const formatDateToLocalDateTime = (dateString: string): string => {
                const date = new Date(dateString);
                return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
            };

            const requestBody = {
                shiftPlanId,
                users: [],
                startDate: formatDateToLocalDateTime(shiftStartDate),
                endDate: formatDateToLocalDateTime(shiftEndDate),
            };
            console.log(requestBody)
            await axios.post(`http://localhost:8080/api/shiftPlans/${shiftPlanId}/addShift`, requestBody, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            setSuccessMessage("Schicht erfolgreich zum Plan hinzugefügt!");
        } catch (error) {
            console.error("Error adding shift to plan:", error);
            alert("Fehler beim Hinzufügen der Schicht zum Plan.");
        }
    };

    return (
        <div>
            <NavbarComponent/>
        <div className="grid grid-cols-3 gap-4 p-8 min-h-screen bg-gray-100">
            {/* Left Section: Previous Shift Plan */}
            <div className="col-span-2 bg-white shadow-md rounded-lg p-4">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Vorherige Schichtpläne</h2>

                {/* Controls to change week and department */}
                <div className="mb-4">
                    <label className="block  text-gray-700 font-medium mb-2" htmlFor="startDate">
                        Startdatum der Woche
                    </label>
                    <input
                        type="date"
                        id="startDate"
                        value={startDate}
                        onChange={handleDateChange}
                        className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300"
                    />
                </div>

                <div className="mb-4 ">
                    <label className="block  text-gray-700 font-medium mb-2" htmlFor="departmentId">
                        Abteilung
                    </label>
                    <select
                        id="departmentId"
                        value={departmentId ?? ""}
                        onChange={handleDepartmentChange}
                        className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300"
                    >
                        {departments.map((department) => (
                            <option key={department.id} value={department.id}>
                                {department.name}
                            </option>
                        ))}
                    </select>
                </div>

                {departmentId && <PreviousShiftplans startDate={startDate} departmentId={departmentId} />}
            </div>

            {/* Right Section: Create and Add Shift */}
            <div className="col-span-1 bg-white shadow-md rounded-lg p-4">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Schicht und Schichtplan erstellen</h2>

                {/* Create Shift Plan */}
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">Schichtplan erstellen</label>
                    <button
                        onClick={createShiftPlan}
                        disabled={loading}
                        className={`px-4 py-2 rounded-md text-white ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"} focus:outline-none focus:ring focus:ring-green-300`}
                    >
                        {loading ? "Erstellen..." : "Schichtplan erstellen"}
                    </button>
                </div>

                {/* Create Shift */}
                <div className="mb-6">
                    <h3 className="text-md font-bold mb-2">Schicht erstellen</h3>
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="shiftStartDate">Startzeit</label>
                    <input
                        type="datetime-local"
                        id="shiftStartDate"
                        value={shiftStartDate}
                        onChange={(e) => setShiftStartDate(e.target.value)}
                        className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300 mb-2"
                    />

                    <label className="block text-gray-700 font-medium mb-2" htmlFor="shiftEndDate">Endzeit</label>
                    <input
                        type="datetime-local"
                        id="shiftEndDate"
                        value={shiftEndDate}
                        onChange={(e) => setShiftEndDate(e.target.value)}
                        className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300 mb-4"
                    />

                    <button
                        onClick={createShift}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
                    >
                        Schicht erstellen
                    </button>
                </div>

                {/* Add Shift to Shift Plan */}
                <div>
                    <h3 className="text-md font-bold mb-2">Schicht zu Schichtplan hinzufügen</h3>
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="shiftPlanId">Schichtplan ID</label>
                    <input
                        type="number"
                        id="shiftPlanId"
                        value={shiftPlanId ?? ""}
                        onChange={(e) => setShiftPlanId(Number(e.target.value))}
                        className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring focus:ring-indigo-300 mb-4"
                    />

                    <button
                        onClick={addShiftToPlan}
                        className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring focus:ring-purple-300"
                    >
                        Schicht hinzufügen
                    </button>
                </div>

                {successMessage && <p className="mt-4 text-green-600 font-medium">{successMessage}</p>}
            </div>
        </div>
        </div>
    );
};

export default CreateShiftPlan;
