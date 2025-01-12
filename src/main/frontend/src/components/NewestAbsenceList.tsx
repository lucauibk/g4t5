import React, { useEffect, useState } from "react";
import "../styles/Flip.css"; // CSS enthält die Flip-Logik
import dayjs, { Dayjs } from "dayjs";

import { Absence } from "../DTO/Absence";

import { fetchAllAvailabilities } from "../utilities/AbsenceCRUD";
import { UserDTO, Userx } from "../DTO/Userx";
import { useUser } from "../services/userservice";
const Card: React.FC<{
    start: Dayjs;
    end: Dayjs;
    title: number;
    user: Userx | undefined;
}> = ({ title, start, end, user }) => {
    const [flipped, setFlipped] = useState(false);
    const WeekdaysBetweenDates: React.FC<{ start: Dayjs; end: Dayjs }> = ({
                                                                              start,
                                                                              end,
                                                                          }) => {
        const getWeekdaysBetweenDates = (start: Dayjs, end: Dayjs): string[] => {
            const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
            const days = [];
            for (
                let date = start;
                date.isBefore(end) || date.isSame(end);
                date = date.add(1, "day")
            ) {
                days.push(weekdays[date.day()]);
            }

            return Array.from(new Set(days));
        };

        const weekdays = getWeekdaysBetweenDates(start, end);

        return <h3>{weekdays.join(", ")}</h3>;
    };

    return (
        <div
            className={`card relative w-[95%] h-[200px] cursor-pointer ${
                flipped ? "flipped" : ""
            }`}
            onClick={() => setFlipped(!flipped)}
        >
            {/* Front Face */}

            <div className="face front bg-gray-800 flex justify-center items-center">
                <div className="text-center">
          <span className="material-symbols-outlined text-red-500 text-6xl">
            person_cancel
          </span>

                    <p>{user?.lastName}</p>
                    <WeekdaysBetweenDates start={start} end={end} />
                </div>
            </div>

            {/* Back Face */}
            <div className="face back bg-customWhite-dark flex justify-center items-center shadow-lg p-4">
                <div className="text-center">
                    <p className="text-gray-800 mb-4">Id: {title}</p>
                    <p className="text-gray-800 mb-4">Start: {start.toLocaleString()}</p>
                    <p className="text-gray-800 mb-4">End: {end.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

const NewestAbsenceList: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Absence[]>([]);

    const { fetchUser, userCache } = useUser();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadAvailabilities() {
            try {
                const data = await fetchAllAvailabilities();
                setAvailabilities(data);

                const userFetches = data.map((availability) =>
                    fetchUser(availability.userId)
                );
                await Promise.all(userFetches);
            } catch (err) {
                setError("Failed to fetch availabilities");
            }
        }

        loadAvailabilities();
    }, [userCache]);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (availabilities.length === 0) {
        return <div>No availabilities found.</div>;
    }

    const sortedAvailabilities = availabilities.sort(
        (a, b) =>
            new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime()
    );

    return (
        <div className="flex  justify-center ">
            <div className="w-[95%]">
                {sortedAvailabilities.map((availability, index) => {
                    const user = userCache.get(availability.userId);
                    return (
                        <Card
                            key={availability.id || index}
                            start={dayjs(availability.startDateTime)}
                            end={dayjs(availability.endDateTime)}
                            title={availability.userId}
                            user={user}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default NewestAbsenceList;
