import React, { useEffect, useState } from 'react';

import '../styles/AvailiabilityList.css';
import {Availability} from "../DTO/Availability";
import {getDummyAvailabilities} from "../dummy/Dummy";
import {fetchAllAvailabilities} from "../utilities/AvailabilityCRUD"; // CSS für Styling

const NewestAvailabilityList: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);

   /*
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
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (availabilities.length === 0) {
        return <div>No availabilities found.</div>;
    }

    // Sortiere die Abwesenheiten nach der neuesten `endDateTime` absteigend
    const sortedAvailabilities = availabilities.sort((a, b) => new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime());
*/
    useEffect(() => {
        // Dummy-Daten verwenden
        const data = getDummyAvailabilities();
        setAvailabilities(data);
    }, []);

    if (availabilities.length === 0) {
        return <div>No availabilities found.</div>;
    }

    // Sortiere die Abwesenheiten nach der neuesten `endDateTime` absteigend
    const sortedAvailabilities = availabilities.sort((a, b) => new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime());
    return (
        <div className="scrollable-list">
            {sortedAvailabilities.map((availability, index) => (
                <div key={index} className="card">
                    <h3>Mitarbeiter ID: {availability.userId}</h3>
                    <p><strong>Abwesenheit ID:</strong> {availability.id}</p>
                    <p><strong>Startdatum:</strong> {new Date(availability.startDateTime).toLocaleString()}</p>
                    <p><strong>Enddatum:</strong> {new Date(availability.endDateTime).toLocaleString()}</p>
                    <p><strong>Wiederkehrend:</strong> {availability.recurring ? 'Ja' : 'Nein'}</p>
                </div>
            ))}
        </div>
    );
};

export default NewestAvailabilityList;
