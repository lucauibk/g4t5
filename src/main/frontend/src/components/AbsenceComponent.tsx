import React, { useState, useEffect } from "react";
import axios from "axios";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import {UserxRole} from "../DTO/Userx";

interface Absence {
    id: number;
    startDate: string;
    endDate: string;
    reason: string;
    employeeId?: string; // Optional for manager view
}

const AbsenceComponent: React.FC = () => {
    const { currentUser } = useUser(); // Zugriff auf den aktuellen Benutzer
    const isManager = currentUser?.roles.includes("MANAGER" as UserxRole); // Rollenprüfung
    const userId = currentUser?.id;

    const [absences, setAbsences] = useState<Absence[]>([]);
    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("");
    const [reason, setReason] = useState<string>("");

    // Abrufen der Abwesenheiten
    useEffect(() => {
        const fetchAbsences = async () => {
            try {
                const mockAbsences = isManager
                    ? [
                        { id: 1, startDate: "2025-01-10", endDate: "2025-01-15", reason: "Vacation", employeeId: "101" },
                        { id: 2, startDate: "2025-02-01", endDate: "2025-02-05", reason: "Sick Leave", employeeId: "102" },
                    ]
                    : [
                        { id: 3, startDate: "2025-03-10", endDate: "2025-03-15", reason: "Personal", employeeId: userId ? String(userId) : undefined },
                    ];
                const simulatedResponse = await new Promise<Absence[]>((resolve) =>
                    setTimeout(() => resolve(mockAbsences), 500)
                );

                setAbsences(simulatedResponse);
            } catch (error) {
                console.error("Error fetching absences:", error);
            }
        };
        fetchAbsences();
    }, [isManager, userId]);

    // Hinzufügen einer Abwesenheit
    const handleSubmit = async () => {
        const newAbsence = { startDate, endDate, reason };
        try {
            await axios.post("/absences", { // add route
                ...newAbsence,
                userId,
            });
            setAbsences([...absences, { ...newAbsence, id: absences.length + 1 }]);
            setStartDate("");
            setEndDate("");
            setReason("");
        } catch (error) {
            console.error("Error adding absence:", error);
        }
    };

    return (
        <div className="absence-form-container">
            {!isManager && (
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
            )}
            <div className="absence-list">
                <h2>{isManager ? "Alle Abwesenheiten" : "Ihre Abwesenheiten"}</h2>
                <ul>
                    {absences.map((absence) => (
                        <li key={absence.id} className="absence-item">
                            {absence.startDate} bis {absence.endDate} - Grund:{" "}
                            {absence.reason || "Kein Grund angegeben"}
                            {isManager && absence.employeeId && (
                                <span> (Mitarbeiter ID: {absence.employeeId})</span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AbsenceComponent;
