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
import { Absence } from "../DTO/Absence";
import axios from 'axios';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AbsenceBarChart: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Absence[]>([]);
    const [lastNames, setLastNames] = useState<Map<number, string>>(new Map());
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadAvailabilities() {
            try {
                // Fetch availabilities
                const response = await axios.get<Absence[]>('/api/absences');
                setAvailabilities(response.data);

                // Extract unique userIds
                const userIds = response.data.map((item) => item.userId);
                const uniqueUserIds = new Set(userIds);

                // Fetch last names for all unique userIds
                const lastNamesMap = await fetchLastNamesForUsers(uniqueUserIds);
                setLastNames(lastNamesMap); // Store last names in state
            } catch (err) {
                console.error('Error fetching availabilities:', err);
                setError('Failed to fetch availabilities');
            }
        }

        loadAvailabilities();
    }, []);

    const fetchLastNamesForUsers = async (userIds: Set<number>) => {
        const userFetches = Array.from(userIds).map(async (userId) => {
            try {
                const response = await axios.get(`/api/admin/${userId}`);
                return { userId, lastName: response.data.lastName };
            } catch (error) {
                console.error(`Error fetching user with ID ${userId}:`, error);
                return { userId, lastName: 'Unknown' }; // Fallback for errors
            }
        });

        const results = await Promise.all(userFetches);
        return new Map(results.map(({ userId, lastName }) => [userId, lastName]));
    };

    if (availabilities.length === 0) {
        return <div>No availabilities to display.</div>;
    }

    // Count the number of absences per userId
    const availabilityCounts = availabilities.reduce<Record<number, number>>((acc, availability) => {
        acc[availability.userId] = (acc[availability.userId] || 0) + 1;
        return acc;
    }, {});

    // Create chart data
    const chartData = {
        labels: Object.keys(availabilityCounts).map((userId) =>
            lastNames.get(Number(userId)) || 'Unknown'
        ), // Replace userId with last name
        datasets: [
            {
                label: 'Number of Absences',
                data: Object.values(availabilityCounts), // Count of absences
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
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

export default AbsenceBarChart;
