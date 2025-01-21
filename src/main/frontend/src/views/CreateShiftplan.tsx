import React, { useState, useEffect } from "react";
import NavbarComponent from "../components/NavbarComponent";
import DepartmentSelector from "../components/DepartmentSelector";

import PreviousShiftplans from "../components/PreviousShiftplans";
import {fetchDepartments} from "../utilities/DepartmentCRUD";
import {addShiftToPlan, createShiftPlan} from "../utilities/ShitplanCRUD";
import ShiftForm from "../components/Shiftform";


const CreateShiftPlan: React.FC = () => {
    const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<number | null>(null);
    const [startDate, setStartDate] = useState("2023-01-01");
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        const loadDepartments = async () => {
            const data = await fetchDepartments();
            setDepartments(data);
            setSelectedDepartment(data.length > 0 ? data[0].id : null); // Setzt nur eine gültige ID
        };
        loadDepartments();
    }, []);
    const handleCreateShiftPlan = async () => {
        if (!selectedDepartment) return alert("Bitte Abteilung auswählen.");

        const requestData = {
            departmentId: selectedDepartment,
            status: ["IN_DRAFT"],
            shifts: [] as [],
            weekStartDate: startDate,
        };

        await createShiftPlan(requestData);
        setSuccessMessage("Schichtplan erfolgreich erstellt!");
    };

    const handleAddShift = async (data: { startDate: string; endDate: string }) => {
        if (!selectedDepartment) return alert("Bitte Abteilung auswählen.");

        const requestData = {

            users: [] as [],
            ...data,
        };

        await addShiftToPlan(selectedDepartment, requestData);
        setSuccessMessage("Schicht erfolgreich hinzugefügt!");
    };

    return (
        <div>
            <NavbarComponent />
            <div className="grid grid-cols-3 gap-4 p-8">
                <div className="col-span-1 bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-lg font-bold">Vorherige Schichtpläne</h2>
                    {selectedDepartment !== null && (
                        <PreviousShiftplans startDate={startDate} departmentId={selectedDepartment} />
                    )}
                </div>
                {/* Rechte Seite: Schichtplan erstellen */}
                <div className="col-span-2 bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-lg font-bold">Schichtplan erstellen</h2>
                    <label>Startdatum:</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="border border-gray-300 rounded-md p-2 w-full mb-4"
                    />

                    <label>Abteilung:</label>
                    <DepartmentSelector
                        departments={departments}
                        selectedDepartment={selectedDepartment}
                        onChange={setSelectedDepartment}
                    />

                    <button
                        onClick={handleCreateShiftPlan}
                        className="bg-green-500 text-white p-2 rounded-md mt-4"
                    >
                        Schichtplan erstellen
                    </button>

                    <h3 className="text-md font-bold mt-6">Neue Schicht hinzufügen</h3>
                    <ShiftForm onSubmit={handleAddShift} />

                    {successMessage && <p className="mt-4 text-green-600">{successMessage}</p>}
                </div>
            </div>
        </div>
    );
};

export default CreateShiftPlan;
