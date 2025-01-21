import React, { useState, useEffect } from "react";
import axios from "axios";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { UserxRole } from "../DTO/Userx";
import { Absence, AbsenceDTO } from "../DTO/Absence";

const AbsenceComponent: React.FC = () => {
    const { currentUser } = useUser();
    const isAdmin = currentUser?.roles.includes(UserxRole.ADMIN);

    const [absences, setAbsences] = useState<Absence[]>([]);
    const [newAbsence, setNewAbsence] = useState<Absence>(
        new Absence({ ...Absence.empty().toJSON(), userId: currentUser?.id || 0 })
    );

    const [error, setError] = useState<string | null>(null);

    const formatDateForInput = (date: string): string => {
        try {
            return new Date(date).toISOString().slice(0, 16);
        } catch (e) {
            console.error("Invalid date format:", date);
            return "";
        }
    };

    // Fetch absences
    useEffect(() => {
        const fetchAbsences = async () => {
            try {
                const endpoint = isAdmin
                    ? "/api/absences"
                    : "/api/users/absents";

                const response = await axios.get<AbsenceDTO[]>(endpoint);
                const absenceList = response.data.map((data) => Absence.fromJSON(data));
                setAbsences(absenceList);
                setNewAbsence(new Absence({ ...Absence.empty().toJSON(), userId: currentUser?.id || 0 }));
            } catch (error) {
                setError("Fehler beim Abrufen der Abwesenheiten.");
                console.error("Error fetching absences:", error);
            }
        };

        fetchAbsences();
    }, [isAdmin]);

    const handleChange = (field: keyof AbsenceDTO, value: string | boolean) => {
        setNewAbsence((prev) => new Absence({ ...prev.toJSON(), [field]: value }));
    };

    const checkOverlap = (): boolean => {
        const newStart = new Date(newAbsence.startDateTime).getTime();
        const newEnd = new Date(newAbsence.endDateTime).getTime();


        return absences.some((absence) => {
            const existingStart = new Date(absence.startDateTime).getTime();
            const existingEnd = new Date(absence.endDateTime).getTime();


            const overlaps =
                newStart <= existingEnd &&
                newEnd >= existingStart;

            if (overlaps) {
                console.log("Überschneidung gefunden:", {
                    newStart,
                    newEnd,
                    existingStart,
                    existingEnd,
                });
            }

            return overlaps;
        });
    };

    const handleSubmit = async () => {
        // Überprüfung auf Überschneidungen
        if (checkOverlap()) {
            setError("Eine Abwesenheit in diesem Zeitraum existiert bereits.");
            return;
        }

        try {
            const endpoint = "/api/absences";
            const response = await axios.post<AbsenceDTO>(
                endpoint,
                newAbsence.toJSON(),
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const createdAbsence = Absence.fromJSON(response.data);
            setAbsences((prev) => [...prev, createdAbsence]);
            setNewAbsence(new Absence({ ...Absence.empty().toJSON(), userId: currentUser?.id || 0 }));
            setError(null);
        } catch (error) {
            setError("Fehler beim Speichern der Abwesenheit.");
            console.error("Error adding absence:", error);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const endpoint = `/api/absences/${id}`;
            await axios.delete(endpoint);
            setAbsences((prev) => prev.filter((absence) => absence.id !== id));
            setError(null);
        } catch(error){
            setError("Fehler beim Löschen der Abwesenheit.");
            console.error("Error deleting absence:", error);
        }
    }



    return (
        <div className="absence-form-container">
            {/* Error Message */}
            {error && <div className="error-message">{error}</div>}

            {/* Absence Form for Employees */}
            {!isAdmin && (
                <form className="absence-form">
                    <label className="absence-label">
                        Startdatum:
                        <input
                            className="absence-input"
                            type="datetime-local"
                            value={formatDateForInput(newAbsence.startDateTime)}
                            onChange={(e) => handleChange("startDateTime", e.target.value)}
                        />
                    </label>
                    <label className="absence-label">
                        Enddatum:
                        <input
                            className="absence-input"
                            type="datetime-local"
                            value={formatDateForInput(newAbsence.endDateTime)}
                            onChange={(e) => handleChange("endDateTime", e.target.value)}
                        />
                    </label>
                    <label className="absence-label">
                        Wiederkehrend:
                        <input
                            className="absence-input"
                            type="checkbox"
                            checked={newAbsence.recurring}
                            onChange={(e) => handleChange("recurring", e.target.checked)}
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

            {/* Absences List */}
            <div className="absence-list">
                <h2>{isAdmin ? "Alle Abwesenheiten" : "Ihre Abwesenheiten"}</h2>
                <ul>
                    {absences.length > 0 ? (
                        absences.map((absence) => (
                            <li key={absence.id} className="absence-item">
                                {absence.startDateTime} bis {absence.endDateTime} -{" "}
                                {absence.recurring ? "Wiederkehrend" : "Einmalig"}
                                {isAdmin && absence.userId && (
                                    <span> (Mitarbeiter ID: {absence.userId})</span>
                                )}
                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(absence.id as number)}
                                >
                                    Löschen
                                </button>
                            </li>
                        ))
                    ) : (
                        <p>Keine Abwesenheiten vorhanden.</p>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default AbsenceComponent;
