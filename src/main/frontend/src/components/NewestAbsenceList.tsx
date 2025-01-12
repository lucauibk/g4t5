import React, { useEffect, useState } from 'react';
import '../styles/Flip.css'; // CSS enthält die Flip-Logik
import dayjs, { Dayjs} from 'dayjs';
import {UserCrud} from '../utilities/UserCrud'

//import '../styles/AvailiabilityList.css';
import {Absence} from "../DTO/Absence";
import {getDummyAvailabilities} from "../dummy/Dummy";
import {fetchAllAvailabilities} from "../utilities/AbsenceCRUD";
import {UserDTO, Userx} from "../DTO/Userx"; // CSS für Styling
const Card: React.FC<{
    start: Dayjs;
    end: Dayjs;
    title: number;
    user: Userx | undefined;

}> = ({  title, start, end, user }) => {
    const [flipped, setFlipped] = useState(false);
    const WeekdaysBetweenDates: React.FC<{ start: Dayjs; end: Dayjs }> = ({ start, end}) => {
        const getWeekdaysBetweenDates = (start: Dayjs, end: Dayjs): string[] => {
            const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];


            // Generate a list of all weekdays
            const days = [];
            for (let date = start; date.isBefore(end) || date.isSame(end); date = date.add(1, 'day')) {
                days.push(weekdays[date.day()]);
            }

            // Return unique weekdays
            return Array.from(new Set(days));
        };

        const weekdays = getWeekdaysBetweenDates(start, end);

        return (
            <h3>
                {weekdays.join(', ')}
            </h3>
        );
    };


    return (
        <div
            className={`card relative w-[95%] h-[200px] cursor-pointer ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped(!flipped)}
        >
            {/* Front Face */}
            <div className="face front bg-gray-800 flex justify-center items-center">
                <div className="text-center">
                   <span className="material-symbols-outlined text-red-500 text-6xl">
                           person_cancel
                    </span>
                    <h3 className="text-white text-xl">{title}</h3>
                    <h3>{user?.firstName}</h3>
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
    const [userCache, setUserCache] = useState<Map<number, Userx>>(new Map());


    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadAvailabilities() {
            try {
                const data = await fetchAllAvailabilities();
                setAvailabilities(data);
            } catch (err) {
                setError('Failed to fetch availabilities');
            }
        }

        loadAvailabilities();
    },

        []);
    // Funktion, um Benutzer basierend auf der userId abzurufen und zu cachen
    const fetchUser = async (userId: number): Promise<Userx | null> => {
        if (userCache.has(userId)) {
            return userCache.get(userId) || null;
        }

        try {
            const user = await UserCrud.getUserbyID(userId); // API-Abfrage für Benutzer
            setUserCache((prevCache) => new Map(prevCache).set(userId, user)); // Benutzer cachen
            return user;
        } catch (err) {
            console.error(`Fehler beim Laden des Benutzers mit ID ${userId}:`, err);
            return null;
        }
    };

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (availabilities.length === 0) {
        return <div>No availabilities found.</div>;
    }

    // Sortiere die Abwesenheiten nach der neuesten `endDateTime` absteigend
    const sortedAvailabilities = availabilities.sort((a, b) => new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime());

    /*
    useEffect(() => {
        // Dummy-Daten verwenden
        const data = getDummyAvailabilities();
        setAvailabilities(data);
    }, []);

    if (availabilities.length === 0) {
        return <div>No availabilities found.</div>;
    }
*/
    // Sortiere die Abwesenheiten nach der neuesten `endDateTime` absteigend
    //const sortedAvailabilities = availabilities.sort((a, b) => new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime());
    return (
        <div className="flex  justify-center ">
            
            <div className="w-[95%]">
                {sortedAvailabilities.map((availability, index) => (
                <Card


                    start={dayjs(availability.startDateTime)}
                    end={dayjs(availability.endDateTime)}
                    title={availability.userId}
                    user={userCache.get(availability.userId)}

                />
                ))}
            </div>
        </div>
    );
};

export default NewestAbsenceList;
