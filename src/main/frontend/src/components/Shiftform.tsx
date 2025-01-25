import React, { useState } from "react";

interface ShiftFormProps {
    onSubmit: (data: { startDate: string; endDate: string, shiftPlanId:number | undefined }) => void;
}

/**
 * ShiftForm component
 *
 * This component renders a form to create a new shift with start time, end time, and shift plan ID.
 * It validates the shift plan ID before submitting the form data.
 *
 */
const ShiftForm: React.FC<ShiftFormProps> = ({ onSubmit }) => {
    const [shiftStartDate, setShiftStartDate] = useState("2025-01-20T08:00:00");
    const [shiftEndDate, setShiftEndDate] = useState("2025-01-20T16:00:00");
    const [id, setId] = useState<string>("");

    /**
     * Handles the form submission
     *
     * Validates the shift plan ID and calls the onSubmit function with the form data.
     */
    const handleSubmit = () => {
        const numericId = id ? parseInt(id, 10) : undefined;
        if (!numericId) {
            alert("Bitte eine gültige Schichtplan-ID eingeben.");
            return;
        }
        onSubmit({ startDate: shiftStartDate, endDate: shiftEndDate, shiftPlanId: numericId });
    };

    return (
        <div>
            <label>Startzeit:</label>
            <input
                type="datetime-local"
                value={shiftStartDate}
                onChange={(e) => setShiftStartDate(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <label>Endzeit:</label>
            <input
                type="datetime-local"
                value={shiftEndDate}
                onChange={(e) => setShiftEndDate(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <label>ShiftplanID</label>
            <input
                type="number"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white p-2 rounded-md mt-2"
            >
                Schicht erstellen
            </button>
        </div>
    );
};

export default ShiftForm;