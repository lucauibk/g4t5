import React from "react";
import useAbsences from "../CustomHooks/useAbsence";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { UserxRole } from "../DTO/Userx";
import {AbsenceDTO} from "../DTO/Absence";

const AbsenceComponent: React.FC = () => {
    const { currentUser } = useUser();
    const isAdmin = currentUser?.roles.includes(UserxRole.ADMIN);
    const currentUserId = currentUser?.id;

    const {
        absences,
        newAbsence,
        error,
        handleChange,
        handleSubmit,
        handleDelete,
    } = useAbsences(isAdmin as boolean, currentUserId);

    const formatDateForInput = (date: string): string => {
        try {
            return new Date(date).toISOString().slice(0, 16);
        } catch {
            return "";
        }
    };

    return (
        <div className="absence-form-container">
            {error && <div className="error-message">{error}</div>}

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

            <div className="absence-list">
                <h2>{isAdmin ? "Alle Abwesenheiten" : "Ihre Abwesenheiten"}</h2>
                <ul>
                    {absences.length > 0 ? (
                        absences.map((absence: AbsenceDTO) => (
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
                                    <i className="pi pi-trash" style={{marginLeft:"8px"}}></i>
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
