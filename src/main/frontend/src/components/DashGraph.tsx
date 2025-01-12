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
import axios from 'axios';
import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const OccupiedFreeGraph: React.FC = () => {
    const [availabilities, setAvailabilities] = useState<Absence[]>([]);
    const [userStatuses, setUserStatuses] = useState<{ occupied: number; free: number }>({
        occupied: 0,
        free: 0,
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                // Fetch all absences
                const absenceResponse = await axios.get<Absence[]>('/api/absences');
                setAvailabilities(absenceResponse.data);

                // Extract unique user IDs
                const userIds = Array.from(new Set(absenceResponse.data.map((item) => item.userId)));

                // Fetch user data for all unique user IDs
                const userFetches = userIds.map(async (userId: number) => {
                    try {
                        const userResponse = await axios.get<Userx>(`/api/admin/${userId}`);
                        return new Userx(userResponse.data); // Convert to Userx instance
                    } catch (error) {
                        console.error(`Error fetching user data for userId ${userId}:`, error);
                        return null; // Handle error gracefully
                    }
                });

                const users = (await Promise.all(userFetches)).filter((user) => user !== null) as Userx[];

                // Count users who are occupied vs. free
                const statusCounts = users.reduce<{ occupied: number; free: number }>(
                    (acc, user) => {
                        if (user.occupied.length > 0) {
                            acc.occupied += 1; // User has occupied days
                        } else {
                            acc.free += 1; // User is free
                        }
                        return acc;
                    },
                    { occupied: 0, free: 0 } // Initial accumulator value
                );

                setUserStatuses(statusCounts);
            } catch (err) {
                console.error('Error loading data:', err);
                setError('Failed to load data');
            }
        }

        loadData();
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (availabilities.length === 0) {
        return <div>No data available</div>;
    }

    // Prepare data for the graph
    const chartData = {
        labels: ['Occupied', 'Free'],
        datasets: [
            {
                label: 'Number of Users',
                data: [userStatuses.occupied, userStatuses.free], // Occupied and free counts
                backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(75, 192, 192, 0.6)'],
                borderColor: ['rgba(255, 99, 132, 1)', 'rgba(75, 192, 192, 1)'],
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
                text: 'Occupied vs Free Users',
            },
        },
    };

    return (
        <div>
            <Bar data={chartData} options={chartOptions} />
        </div>
    );
};

export default OccupiedFreeGraph;
