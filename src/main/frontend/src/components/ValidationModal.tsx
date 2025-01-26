import React, { useEffect, useState } from "react";
import axios from "axios";

interface AddShiftModalProps {
    onClose: () => void;
    onSave: (shift: any) => void;
    departments: any[];
    shiftPlans: any[];
    weekStartDate: Date;
    selectedStatus: string;
}

/**
 * ValidationModal component
 *
 * This component provides a modal for validating and saving shift plans.
 *
 */
const ValidationModal: React.FC<AddShiftModalProps> = ({
                                                           onClose,
                                                           onSave,
                                                           departments,
                                                           shiftPlans,
                                                           weekStartDate,
                                                           selectedStatus,
                                                       }) => {

    const [departmentId, setDepartmentId] = useState<number | null>(null);
    const [shiftPlanId, setShiftPlanId] = useState<number | null>(null);
    const [localShiftPlans, setLocalShiftPlans] = useState<any[]>(shiftPlans);
    const [noShiftPlanFound, setNoShiftPlanFound] = useState(false);
    const [statusText, setStatusText] = useState<string>("");

    useEffect(() => {
        if (noShiftPlanFound) {
            const timer = setTimeout(() => setNoShiftPlanFound(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [noShiftPlanFound]);

    /**
     * Fetches shift plans from the API based on department ID and week start date.
     *
     * @async
     * @function fetchShiftPlans
     * @param {number} departmentId - The ID of the selected department
     * @param {string} formattedWeekStartDate - The formatted week start date (YYYY-MM-DD)
     * @returns {Promise<any[]>} - A promise that resolves to an array of valid shift plans
     */
    const fetchShiftPlans = async (departmentId: number, formattedWeekStartDate: string): Promise<any[]> => {
        try {
            const response = await axios.get(`/api/department/shiftPlan/${departmentId}/${formattedWeekStartDate}`);
            return response.data.filter((plan: any) =>
                Array.isArray(plan.status) && plan.status.includes(selectedStatus)
            );
        } catch (error) {
            handleAxiosError(error);
            return [];
        }
    };

    /**
     * Handles Axios errors by setting appropriate status messages.
     *
     * @function handleAxiosError
     * @param {any} error - The error thrown by Axios
     */
    const handleAxiosError = (error: any) => {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                setStatusText("Shiftplan hasn't been created yet");
                setNoShiftPlanFound(true);
            } else {
                console.error("Anderer Fehler:", error.response?.status, error);
            }
        } else {
            console.error("Unbekannter Fehler:", error);
        }
    };

    /**
     * Creates a new shift plan and updates the local state.
     *
     * @function createShiftPlan
     * @param {number} shiftPlanId - The ID of the new shift plan
     * @param {number} departmentId - The ID of the department
     * @param {string} weekStartDate - The formatted week start date (YYYY-MM-DD)
     */
    const createShiftPlan = (shiftPlanId: number, departmentId: number, weekStartDate: string) => {
        const newShiftPlan = {
            id: shiftPlanId,
            departmentId: departmentId,
            weekStartDate: weekStartDate,
            status: selectedStatus,
        };
        setLocalShiftPlans(prev => [...prev, newShiftPlan]);
        setShiftPlanId(shiftPlanId);
    };

    /**
     * Handles the change of the selected department.
     * Fetches the shift plans for the selected department and updates the state.
     *
     * @async
     * @function handleDepartmentChange
     * @param {number} id - The ID of the selected department
     */
    const handleDepartmentChange = async (id: number) => {
        setDepartmentId(id);
        const relatedPlans = localShiftPlans.filter((plan: any) => plan.departmentId === id);

        if (relatedPlans.length > 0) {
            setShiftPlanId(relatedPlans[0]?.id || null);
            return;
        }

        const correctedWeekStartDate = new Date(weekStartDate);
        correctedWeekStartDate.setDate(correctedWeekStartDate.getDate() + 1);
        const formattedWeekStartDate = correctedWeekStartDate.toISOString().split("T")[0];

        const validPlans = await fetchShiftPlans(id, formattedWeekStartDate);

        if (validPlans.length > 0) {
            const newShiftPlanId = validPlans[0].id;
            const planExists = localShiftPlans.some((plan: any) => plan.id === newShiftPlanId);

            if (!planExists) {
                createShiftPlan(newShiftPlanId, id, formattedWeekStartDate);
            } else {
                setShiftPlanId(newShiftPlanId);
            }
        } else {
            setShiftPlanId(null);
            setStatusText("No Shiftplan with this Status found");
            setNoShiftPlanFound(true);
        }
    };

    /**
     * Handles the save action.
     * Validates the selected shift plan and calls the onSave function.
     *
     * @function handleSave
     */
    const handleSave = () => {
        if (!shiftPlanId) {
            setStatusText("Please select the Shiftplan");
            setNoShiftPlanFound(true);
            return;
        }

        onSave(shiftPlanId);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Validate Shiftplan</h2>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Abteilung</label>
                    <select
                        value={departmentId || ""}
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
                        value={shiftPlanId || ""}
                        onChange={(e) => setShiftPlanId(Number(e.target.value))}
                        className="w-full px-3 py-2 border rounded"
                    >
                        <option value="" disabled>
                            Schichtplan wählen
                        </option>
                        {localShiftPlans
                            .filter((plan: any) => plan.departmentId === departmentId)
                            .map((plan: any) => (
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
            {noShiftPlanFound && (
                <div
                    className="
          fixed
          top-4
          right-4
          w-80
          h-24
          flex
          items-center
          justify-center
          rounded-lg
          shadow-md
          border-l-4
          border-red-500
          bg-red-500/20
          backdrop-blur-xl
          text-white
          px-4
          py-3
          animate-slideInRight
        "
                >
                    <p className="text-center ">
                        {statusText}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ValidationModal;
