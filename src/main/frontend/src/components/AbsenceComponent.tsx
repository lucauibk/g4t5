import React, { useState } from "react";

interface Absence {
    id: number;
    startDate: string;
    endDate: string;
    reason: string;
}

const AddAbsenceForm: React.FC = () => {
    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("");
    const [reason, setReason] = useState<string>("");
    const [absences, setAbsences] = useState<Absence[]>([]);

    const handleSubmit = () => {
        const newAbsence: Absence = {
            id: absences.length + 1,
            startDate,
            endDate,
            reason,
        };

        setAbsences([...absences, newAbsence]);
        setStartDate("");
        setEndDate("");
        setReason("");
    };

    return (
        <div className="absence-form-container">
            <form className="absence-form">
                <label className="absence-label">
                    Startdatum:
                    <input
                        className="absence-input"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </label>
                <label className="absence-label">
                    Enddatum:
                    <input
                        className="absence-input"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </label>
                <label className="absence-label">
                    Grund (optional):
                    <input
                        className="absence-input"
                        type="text"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />
                </label>
                <button
                    className="absence-button"
                    type="button"
                    onClick={handleSubmit}
                >
                    Abwesenheit eintragen
                </button>
            </form>
            <div className="absence-list">
                <h2>Eingetragene Abwesenheiten</h2>
                <ul>
                    {absences.map((absence) => (
                        <li key={absence.id} className="absence-item">
                            {absence.startDate} bis {absence.endDate} - Grund: {absence.reason || "Kein Grund angegeben"}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AddAbsenceForm;
