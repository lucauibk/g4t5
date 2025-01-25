import React, { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";

import { Absence } from "../DTO/Absence";
import { fetchAllAvailabilities } from "../utilities/AbsenceCRUD";
import { Userx } from "../DTO/Userx";
import { useUser } from "../services/userservice";

interface CardProps {
    user: Userx | undefined;
    start: Dayjs;
    end: Dayjs;
    title: number; // z.B. userId
}

const Card: React.FC<CardProps> = ({ user, start, end, title }) => {
    return (
        <div className="w-full  bg-customBlack shadow-md rounded-lg p-8 flex items-center justify-between">
            {/* Icon */}
            <span className="material-symbols-outlined text-5xl text-red-500 mr-4">
        person_cancel
      </span>

            {/* Textinfos */}
            <div className="flex flex-col text-left">
                <p className="font-semibold text-xl">{user?.lastName}</p>
                <p className="text-gray-600">ID: {title}</p>
                <p className="text-gray-600 mt-1">
                    Start: {start.format("YYYY-MM-DD HH:mm")}
                </p>
                <p className="text-gray-600">
                    End: {end.format("YYYY-MM-DD HH:mm")}
                </p>
            </div>
        </div>
    );
};

const NewestAbsenceList: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Absence[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Filter-States
    const [nameFilter, setNameFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");

    const { fetchUser, userCache } = useUser();

    useEffect(() => {
        async function loadAvailabilities() {
            try {
                const data = await fetchAllAvailabilities();
                setAvailabilities(data);

                // Nutzer laden
                const userFetches = data.map((absence) => fetchUser(absence.userId));
                await Promise.all(userFetches);
            } catch (err) {
                setError("Failed to fetch availabilities");
            }
        }
        loadAvailabilities();
    }, [fetchUser]);

    if (error) {
        return <div className="p-4">Error: {error}</div>;
    }

    if (availabilities.length === 0) {
        return <div className="p-4">No availabilities found.</div>;
    }

    // Beispiel: nach Enddatum absteigend sortieren
    const sortedAvailabilities = [...availabilities].sort(
        (a, b) =>
            new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime()
    );

    // ---------------------------------------------------
    // Filter-Logik
    // ---------------------------------------------------
    const filteredAvailabilities = sortedAvailabilities.filter((item) => {
        const user = userCache.get(item.userId);

        // 1) Filter nach Name
        //    Prüfen, ob der "lastName" überhaupt existiert und ob er das Filter-Text enthält
        const matchesName =
            nameFilter.trim().length === 0 ||
            (user?.lastName &&
                user.lastName.toLowerCase().includes(nameFilter.toLowerCase()));

        // 2) Filter nach Datum (Start oder End)
        //    Wir versuchen, das dateFilter als Datum zu interpretieren
        //    Falls es kein gültiges Datum ist, prüfen wir es nur als einfachen String auf YYYY-MM-DD
        let matchesDate = true;
        if (dateFilter.trim().length > 0) {
            const parsed = dayjs(dateFilter);
            const itemStart = dayjs(item.startDateTime);
            const itemEnd = dayjs(item.endDateTime);

            if (parsed.isValid()) {
                // Wenn dateFilter als Datum parsebar ist, prüfen wir Tag-Gleichheit
                matchesDate =
                    itemStart.isSame(parsed, "day") || itemEnd.isSame(parsed, "day");
            } else {
                // Fallback: einfacher String-Vergleich (z. B. "2025-01")
                const startString = itemStart.format("YYYY-MM-DD");
                const endString = itemEnd.format("YYYY-MM-DD");
                matchesDate =
                    startString.includes(dateFilter) || endString.includes(dateFilter);
            }
        }

        return matchesName && matchesDate;
    });

    return (
        <div className="p-4 bg-customBlack-light max-h-[600px] hide-scrollbar overflow-y-auto">
            {/* Filter-Inputs */}
            <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-x-4 md:space-y-0">
                <div>
                    <label className="block text-white font-semibold mb-1">
                        Name Filter
                    </label>
                    <input
                        type="text"
                        className="border border-gray-300 rounded p-2 w-full"
                        placeholder="Nach Name suchen..."
                        value={nameFilter}
                        onChange={(e) => setNameFilter(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-white font-semibold mb-1">
                        Datum Filter
                    </label>
                    <input
                        type="text"
                        className="border border-gray-300 rounded p-2 w-full"
                        placeholder="YYYY-MM-DD"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                    />
                </div>
            </div>

            {/* Liste der gefilterten Karten */}
            <div className="flex flex-col space-y-4">
                {filteredAvailabilities.map((availability, index) => {
                    const user = userCache.get(availability.userId);

                    return (
                        <Card
                            key={availability.id ?? index}
                            user={user}
                            title={availability.userId}
                            start={dayjs(availability.startDateTime)}
                            end={dayjs(availability.endDateTime)}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default NewestAbsenceList;
