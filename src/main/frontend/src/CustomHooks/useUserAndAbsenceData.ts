import { useEffect, useState } from "react";
import { Userx } from "../DTO/Userx";
import { Absence } from "../DTO/Absence";

const useUserAndAbsenceData = () => {
    const [allUsers, setAllUsers] = useState<Userx[]>([]);
    const [absences, setAbsences] = useState<Absence[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersResponse, absencesResponse] = await Promise.all([
                    fetch("/api/users"),
                    fetch("/api/absences"),
                ]);

                const usersData: Userx[] = await usersResponse.json();
                const absencesData: Absence[] = await absencesResponse.json();

                setAllUsers(usersData);
                setAbsences(absencesData);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Failed to fetch data.");
            }
        };

        fetchData();
    }, []);

    return { allUsers, absences, error };
};

export default useUserAndAbsenceData;
