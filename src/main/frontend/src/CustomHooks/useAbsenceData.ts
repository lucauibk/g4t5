import { useEffect, useState } from "react";
import axios from "axios";
import { Absence } from "../DTO/Absence";

interface AbsenceData {
    availabilityCounts: Record<number, number>;
    lastNames: Map<number, string>;
    error: string | null;
}

const useAbsenceData = (): AbsenceData => {
    const [availabilityCounts, setAvailabilityCounts] = useState<Record<number, number>>({});
    const [lastNames, setLastNames] = useState<Map<number, string>>(new Map());
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadAvailabilities = async () => {
            try {
                const response = await axios.get<Absence[]>("/api/absences");
                const absences = response.data;

                // Zählen der Abwesenheiten
                const counts = absences.reduce<Record<number, number>>(
                    (acc, availability) => {
                        acc[availability.userId] = (acc[availability.userId] || 0) + 1;
                        return acc;
                    },
                    {}
                );

                setAvailabilityCounts(counts);

                // Benutzernamen abrufen
                const uniqueUserIds = new Set(absences.map((item) => item.userId));
                const lastNamesMap = await fetchLastNamesForUsers(uniqueUserIds);
                setLastNames(lastNamesMap);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Failed to fetch data.");
            }
        };

        loadAvailabilities();
    }, []);

    const fetchLastNamesForUsers = async (userIds: Set<number>) => {
        const userFetches = Array.from(userIds).map(async (userId) => {
            try {
                const response = await axios.get(`/api/admin/${userId}`);
                return { userId, lastName: response.data.lastName };
            } catch (error) {
                console.error(`Error fetching user with ID ${userId}:`, error);
                return { userId, lastName: "Unknown" }; // Fallback
            }
        });

        const results = await Promise.all(userFetches);
        return new Map(results.map(({ userId, lastName }) => [userId, lastName]));
    };

    return { availabilityCounts, lastNames, error };
};

export default useAbsenceData;
