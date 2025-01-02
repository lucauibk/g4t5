import React, { useEffect, useState } from 'react';

import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import {Availability} from "../DTO/Availability";
import {fetchAllAvailabilities} from "../utilities/AvailabilityCRUD";
import {getDummyAvailabilities} from "../dummy/Dummy";

// Registriere ChartJS-Komponenten
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AvailabilityBarChart: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  /*  const [error, setError] = useState<string | null>(null);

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
*/
    useEffect(() => {
        // Dummy-Daten verwenden
        const data = getDummyAvailabilities();
        setAvailabilities(data);
    }, []);

    if (availabilities.length === 0) {
        return <div>No availabilities to display.</div>;
    }
    // Berechne die Anzahl der Abwesenheiten pro Mitarbeiter
    const availabilityCounts = availabilities.reduce<Record<number, number>>((acc, availability) => {
        acc[availability.userId] = (acc[availability.userId] || 0) + 1;
        return acc;
    }, {});



    // Labels und Daten für das Diagramm
    const chartData = {
        labels: Object.keys(availabilityCounts), // userId als Strings
        datasets: [
            {
                label: 'Number of Absences',
                data: Object.values(availabilityCounts), // Anzahl der Abwesenheiten
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: 'Absences per Employee',
            },
        },
    };

    return (
        <div>
            <Bar data={chartData} options={chartOptions} />
        </div>
    );
};

export default AvailabilityBarChart;
