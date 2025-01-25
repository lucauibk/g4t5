import React, { useState, useEffect } from "react";
import axios from "axios";

import NavbarComponent from "../components/NavbarComponent";
import DepartmentSelector from "../components/DepartmentSelector";
import PreviousShiftplans from "../components/PreviousShiftplans";
import { createShiftPlan, copyShiftPlan } from "../utilities/ShitplanCRUD";
import { useUser } from "../Contexts/AuthenticatedUserContext";

const CreateShiftPlan: React.FC = () => {
    const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<number | null>(null);
    const [startDate, setStartDate] = useState("2023-01-01");
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [selectedOldShiftPlanId, setSelectedOldShiftPlanId] = useState<number | null>(null);

    const { currentUser } = useUser();

    /**
     * Load manager's departments
     */
    useEffect(() => {
        const loadManagerDepartments = async () => {
            try {
                if (!currentUser?.id) return;

                const response = await axios.get<{ id: number; name: string }[]>(
                    `/api/department/manager/${currentUser.id}`
                );

                const data = response.data;
                setDepartments(data);

                if (data.length > 0) {
                    setSelectedDepartment(data[0].id);
                }
            } catch (error) {
                console.error("Failed to load manager departments:", error);
            }
        };

        loadManagerDepartments();
    }, [currentUser]);

    /**
     * Create a brand-new ShiftPlan
     */
    const handleCreateShiftPlan = async () => {
        if (!selectedDepartment) {
            alert("Bitte Abteilung auswählen.");
            return;
        }

        const requestData = {
            departmentId: selectedDepartment,
            status: ["IN_DRAFT"],
            shifts: [] as [],
            weekStartDate: startDate,
        };

        try {
            await createShiftPlan(requestData);
            setSuccessMessage("Schichtplan erfolgreich erstellt!");
        } catch (error) {
            console.error("Fehler beim Erstellen des Schichtplans:", error);
        }
    };

    /**
     * Copy from an old plan
     */
    const handleCopyShiftPlan = async () => {
        if (!selectedOldShiftPlanId) {
            alert("Bitte wähle zunächst einen alten Schichtplan aus.");
            return;
        }
        if (!startDate) {
            alert("Bitte wähle ein Startdatum für den neuen Plan.");
            return;
        }

        try {
            const newPlan = await copyShiftPlan(selectedOldShiftPlanId, startDate);
            setSuccessMessage(
                `Schichtplan #${selectedOldShiftPlanId} wurde kopiert! Neuer Plan: #${newPlan.id}`
            );
        } catch (error) {
            console.error("Fehler beim Kopieren des Schichtplans:", error);
        }
    };

    return (
        <div>
            <NavbarComponent />

            <div className="grid grid-cols-3 bg-customBlack-light h-screen gap-4 p-8">
                {/* Left columns: show previous ShiftPlans of selectedDepartment */}
                <div className="col-span-2 bg-customBlack-light shadow-custom-white p-10  mr-10 rounded-lg p-4">
                    <h2 className="text-lg text-customWhite-light  font-bold">Vorherige Schichtpläne</h2>

                    {selectedDepartment !== null && (
                        <PreviousShiftplans
                            startDate={startDate}
                            departmentId={selectedDepartment}
                            onSelectOldPlan={setSelectedOldShiftPlanId}
                        />
                    )}
                </div>

                {/* Right column: Create or Copy */}
                <div className="col-span-1 bg-customBlack-light shadow-custom-white p-10 mr-10 p-4">
                    <h2 className="text-lg text-customWhite-light font-bold mb-2">Schichtplan erstellen/kopieren</h2>

                    {successMessage && (
                        <div className="bg-green-100 text-green-800 p-2 mb-2 rounded">
                            {successMessage}
                        </div>
                    )}

                    <label className="block text-customWhite-light mb-1">Startdatum:</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="border border-gray-300 bg-customBlack-light text-customWhite-light rounded-md p-2 w-full mb-4"
                    />

                    <label className="block text-customWhite-light mb-1">Abteilung:</label>
                    <DepartmentSelector
                        departments={departments}
                        selectedDepartment={selectedDepartment}
                        onChange={setSelectedDepartment}
                    />

                    <div className="mt-4 flex flex-col space-y-2">
                        {/* Styled "Neuen Schichtplan erstellen" button */}
                        <button
                            onClick={handleCreateShiftPlan}
                            className="
                relative
                px-4 py-2
                rounded-lg
                border-2 border-red-500
                bg-red-500/20
                backdrop-blur-md
                shadow
                text-green-100
                transition-colors
                duration-300
                hover:bg-green-500/30
              "
                        >
                            Neuen Schichtplan erstellen
                        </button>

                        {/* Styled "Aus gewähltem Plan kopieren" button */}
                        <button
                            onClick={handleCopyShiftPlan}
                            className="
                relative
                px-4 py-2
                rounded-lg
                border-2 border-red-500
                bg-red-500/20
                backdrop-blur-md
                shadow
                text-blue-100
                transition-colors
                duration-300
                hover:bg-blue-500/30
              "
                        >
                            Aus gewähltem Plan kopieren
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateShiftPlan;
