import { useState, useEffect } from "react";
import AbsenceService from "../services/AbsenceService";
import { AbsenceDTO } from "../DTO/Absence";

const useAbsences = (isAdmin: boolean, currentUserId: number | undefined) => {
    const [absences, setAbsences] = useState<AbsenceDTO[]>([]);
    const [newAbsence, setNewAbsence] = useState<AbsenceDTO>({
        id: undefined,
        startDateTime: "",
        endDateTime: "",
        recurring: false,
        userId: currentUserId || 0,
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAbsences = async () => {
            try {
                const absenceList = await AbsenceService.fetchAbsences(isAdmin);
                setAbsences(absenceList);
                setNewAbsence({
                    id: undefined,
                    startDateTime: "",
                    endDateTime: "",
                    recurring: false,
                    userId: currentUserId || 0,
                });
            } catch {
                setError("Fehler beim Abrufen der Abwesenheiten.");
            }
        };

        fetchAbsences();
    }, [isAdmin, currentUserId]);

    const handleChange = (field: keyof AbsenceDTO, value: string | boolean) => {
        setNewAbsence((prev) => ({ ...prev, [field]: value }));
    };

    const checkOverlap = (): boolean => {
        const newStart = new Date(newAbsence.startDateTime).getTime();
        const newEnd = new Date(newAbsence.endDateTime).getTime();

        return absences.some((absence) => {
            const existingStart = new Date(absence.startDateTime).getTime();
            const existingEnd = new Date(absence.endDateTime).getTime();

            return newStart <= existingEnd && newEnd >= existingStart;
        });
    };

    const handleSubmit = async () => {
        if (checkOverlap()) {
            setError("Eine Abwesenheit in diesem Zeitraum existiert bereits.");
            return;
        }

        try {
            const createdAbsence = await AbsenceService.createAbsence(newAbsence);
            setAbsences((prev) => [...prev, createdAbsence]);
            setNewAbsence({
                id: undefined,
                startDateTime: "",
                endDateTime: "",
                recurring: false,
                userId: currentUserId || 0,
            });
            setError(null);
        } catch {
            setError("Fehler beim Speichern der Abwesenheit.");
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await AbsenceService.deleteAbsence(id);
            setAbsences((prev) => prev.filter((absence) => absence.id !== id));
            setError(null);
        } catch {
            setError("Fehler beim Löschen der Abwesenheit.");
        }
    };

    return { absences, newAbsence, error, handleChange, handleSubmit, handleDelete };
};

export default useAbsences;
