import React, { useState, useCallback } from "react";
import axios, { AxiosError } from "axios";
import { useNotification } from "../Contexts/NotificationContext";

interface Department {
    id: number;
    name: string;
}

interface ShiftPlan {
    id: number;
    departmentId: number;
    weekStartDate: string;
    status: string[];
}

interface AddShiftModalProps {
    onClose: () => void;
    onSave: (shift: Shift) => void;
    departments: Department[];
    shiftPlans: ShiftPlan[];
    weekStartDate: Date; // Füge das neue Prop hinzu
    selectedStatus: string;
}

interface Shift {
    title: string;
    startDate: string;
    endDate: string;
    departmentId: number | null;
    shiftPlanId: number | null;
}

/**
 * AddShiftModal component
 *
 * This component renders a modal for adding a new shift. It allows the user to input
 * shift details such as title, start time, end time, department, and shift plan.
 * The component fetches shift plans based on the selected department and week start date.
 *
 */
const AddShiftModal: React.FC<AddShiftModalProps> = ({
                                                         onClose,
                                                         onSave,
                                                         departments,
                                                         shiftPlans,
                                                         weekStartDate,
                                                         selectedStatus, // Erhalte das aktuelle WeekStartDate als Prop
                                                     }) => {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [departmentId, setDepartmentId] = useState<number | null>(null);
    const [shiftPlanId, setShiftPlanId] = useState<number | null>(null);
    const [localShiftPlans, setLocalShiftPlans] = useState<ShiftPlan[]>(shiftPlans);

    const { showNotification } = useNotification();

    /**
     * Handles the change of the selected department.
     * Fetches shift plans for the selected department and week start date.
     *
     * @param {number} id - The ID of the selected department
     */
    const handleDepartmentChange = useCallback(async (id: number) => {
        setDepartmentId(id);
        const relatedPlans = filterShiftPlansByDepartment(id);

        if (relatedPlans.length > 0) {
            setShiftPlanId(relatedPlans[0]?.id ?? null);
            return;
        }

        try {
            const formattedWeekStartDate = getFormattedWeekStartDate(weekStartDate);
            console.log("Fetching ShiftPlanId for Department:", id, "Week:", formattedWeekStartDate);

            const response = await fetchShiftPlans(id, formattedWeekStartDate);
            const validPlans = filterValidShiftPlans(response);

            if (validPlans.length > 0) {
                const newShiftPlanId = validPlans[0].id;
                console.log("Received ShiftPlanId with status:", selectedStatus, newShiftPlanId);

                if (!isShiftPlanExists(newShiftPlanId)) {
                    addNewShiftPlan(newShiftPlanId, id, formattedWeekStartDate);
                }

                setShiftPlanId(newShiftPlanId);
            } else {
                handleNoValidShiftPlan();
            }
        } catch (error) {
            handleFetchError(error);
        }
    }, [localShiftPlans, selectedStatus, weekStartDate]);

    // Hilfsfunktionen zur Vereinfachung von handleDepartmentChange

    /**
     * Filtert die ShiftPläne basierend auf der Abteilungs-ID.
     *
     * @param id - Die ID der Abteilung
     * @returns Eine Liste der zugehörigen ShiftPläne
     */
    const filterShiftPlansByDepartment = (id: number): ShiftPlan[] => {
        return localShiftPlans.filter((plan) => plan.departmentId === id);
    };

    /**
     * Formatiert das Startdatum der Woche.
     *
     * @param weekStartDate - Das ursprüngliche Startdatum der Woche
     * @returns Das formatierte Startdatum im YYYY-MM-DD Format
     */
    const getFormattedWeekStartDate = (weekStartDate: Date): string => {
        const correctedDate = new Date(weekStartDate);
        correctedDate.setDate(correctedDate.getDate() + 1);
        return correctedDate.toISOString().split("T")[0];
    };

    /**
     * Ruft ShiftPläne für eine bestimmte Abteilung und ein bestimmtes Startdatum ab.
     *
     * @param id - Die ID der Abteilung
     * @param formattedWeekStartDate - Das formatierte Startdatum der Woche
     * @returns Die Antwort von der API
     */
    const fetchShiftPlans = async (id: number, formattedWeekStartDate: string): Promise<ShiftPlan[]> => {
        try {
            const response = await axios.get<ShiftPlan[]>(`/api/department/shiftPlan/${id}/${formattedWeekStartDate}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    /**
     * Filtert ShiftPläne basierend auf dem ausgewählten Status.
     *
     * @param plans - Die Liste der ShiftPläne
     * @returns Eine Liste der gültigen ShiftPläne
     */
    const filterValidShiftPlans = (plans: ShiftPlan[]): ShiftPlan[] => {
        return plans.filter((plan) =>
            Array.isArray(plan.status) && plan.status.includes(selectedStatus)
        );
    };

    /**
     * Überprüft, ob ein ShiftPlan bereits in den lokalen ShiftPlänen existiert.
     *
     * @param id - Die ID des ShiftPlans
     * @returns True, wenn der ShiftPlan existiert, sonst false
     */
    const isShiftPlanExists = (id: number): boolean => {
        return localShiftPlans.some((plan) => plan.id === id);
    };

    /**
     * Fügt einen neuen ShiftPlan zu den lokalen ShiftPlänen hinzu.
     *
     * @param id - Die ID des neuen ShiftPlans
     * @param departmentId - Die ID der Abteilung
     * @param weekStartDate - Das Startdatum der Woche
     */
    const addNewShiftPlan = (id: number, departmentId: number, weekStartDate: string) => {
        const newShiftPlan: ShiftPlan = {
            id,
            departmentId,
            weekStartDate,
            status: [selectedStatus],
        };
        setLocalShiftPlans((prev) => [...prev, newShiftPlan]);
    };

    /**
     * Behandelt den Fall, wenn keine gültigen ShiftPläne gefunden wurden.
     */
    const handleNoValidShiftPlan = () => {
        setShiftPlanId(null);
        showNotification("Check if your ShiftPlan status is correct", "error");
    };

    /**
     * Behandelt Fehler während des Fetch-Vorgangs.
     *
     * @param error - Der aufgetretene Fehler
     */
    const handleFetchError = (error: unknown) => {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                showNotification("ShiftPlan hasn't been created yet!", "error");
            } else {
                console.error("Anderer Fehler:", error.response?.status, error);
                showNotification("An error occurred while fetching ShiftPlans.", "error");
            }
        } else {
            showNotification("An unknown error occurred!", "error");
        }
    };

    /**
     * Handles the save action.
     * Validates the input fields and calls the onSave function with the new shift data.
     */
    const handleSave = () => {
        if (!title || !startDate || !endDate || !shiftPlanId) {
            showNotification("Please fill out all fields!", "error");
            return;
        }

        const newShift: Shift = {
            title,
            startDate,
            endDate,
            departmentId,
            shiftPlanId,
        };

        onSave(newShift); // Sende die neue Schicht an die Hauptkomponente
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Neue Schicht Hinzufügen</h2>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Titel</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Startzeit</label>
                    <input
                        type="datetime-local"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Endzeit</label>
                    <input
                        type="datetime-local"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Abteilung</label>
                    <select
                        value={departmentId ?? ""}
                        onChange={(e) => handleDepartmentChange(Number(e.target.value))}
                        className="w-full px-3 py-2 border rounded"
                    >
                        <option value="" disabled>
                            Abteilung wählen
                        </option>
                        {departments.map((dep) => (
                            <option key={dep.id} value={dep.id}>
                                {dep.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Schichtplan</label>
                    <select
                        value={shiftPlanId ?? ""}
                        onChange={(e) => setShiftPlanId(Number(e.target.value))}
                        className="w-full px-3 py-2 border rounded"
                        disabled={!departmentId}
                    >
                        <option value="" disabled>
                            Schichtplan wählen
                        </option>
                        {localShiftPlans
                            .filter((plan) => plan.departmentId === departmentId)
                            .map((plan) => (
                                <option key={plan.id} value={plan.id}>
                                    {`Plan ID: ${plan.id} - Startwoche: ${plan.weekStartDate}`}
                                </option>
                            ))}
                    </select>
                </div>

                <div className="flex justify-between">
                    <button
                        onClick={onClose}
                        className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                    >
                        Abbrechen
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Speichern
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddShiftModal;
