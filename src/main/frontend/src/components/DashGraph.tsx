import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import axios from 'axios';
import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx";

// Registriere Chart.js-Komponenten
ChartJS.register(CategoryScale, LinearScale, ArcElement, Title, Tooltip, Legend);

interface Props {
    date: string; // Datum im Format "YYYY-MM-DD"
}

const DateStatusDoughnutGraph: React.FC<Props> = ({ date }) => {
    const [userStatuses, setUserStatuses] = useState<{ absence: number; occupied: number; free: number }>({
        absence: 0,
        occupied: 0,
        free: 0,
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                // Datum in ein Date-Objekt umwandeln
                const targetDate = new Date(date);

                // Fetch all absences
                const absenceResponse = await axios.get<Absence[]>('/api/absences');
                const absences = absenceResponse.data;

                // Extract unique user IDs
                const userIds = Array.from(new Set(absences.map((item) => item.userId)));

                // Fetch user data for all unique user IDs
                const userFetches = userIds.map(async (userId: number) => {
                    try {
                        const userResponse = await axios.get<Userx>(`/api/admin/${userId}`);
                        return new Userx({
                            ...userResponse.data,
                            occupied: userResponse.data.occupied ?? [], // Fallback for occupied
                        });
                    } catch (error) {
                        console.error(`Error fetching user data for userId ${userId}:`, error);
                        return null; // Graceful handling
                    }
                });

                const users = (await Promise.all(userFetches)).filter(
                    (user) => user !== null
                ) as Userx[];

                // Count users into absence, occupied, and free categories
                const statusCounts = users.reduce<{ absence: number; occupied: number; free: number }>(
                    (acc, user) => {
                        const hasAbsence = absences.some(
                            (absence) =>
                                absence.userId === user.id &&
                                new Date(absence.startDateTime).toDateString() === targetDate.toDateString()
                        );
                        const isOccupied = user.occupied.includes(targetDate.getDay());

                        if (hasAbsence) {
                            acc.absence += 1; // User has absences on the given date
                        } else if (isOccupied) {
                            acc.occupied += 1; // User is occupied on the given date
                        } else {
                            acc.free += 1; // User is free on the given date
                        }

                        return acc;
                    },
                    { absence: 0, occupied: 0, free: 0 } // Initial accumulator value
                );

                setUserStatuses(statusCounts);
            } catch (err) {
                console.error('Error loading data:', err);
                setError('Failed to load data');
            }
        }

        loadData();
    }, [date]);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (userStatuses.absence === 0 && userStatuses.occupied === 0 && userStatuses.free === 0) {
        return <div>No data available</div>;
    }

    // Prepare data for the Doughnut chart
    const chartData = {
        labels: ['Absence', 'Occupied', 'Free'],
        datasets: [
            {
                label: 'User Status',
                data: [userStatuses.absence, userStatuses.occupied, userStatuses.free], // Counts for absence, occupied, and free
                backgroundColor: [
                    'rgba(255, 159, 64, 0.6)', // Absence
                    'rgba(255, 99, 132, 0.6)', // Occupied
                    'rgba(75, 192, 192, 0.6)', // Free
                ],
                borderColor: [
                    'rgba(255, 159, 64, 1)', // Absence
                    'rgba(255, 99, 132, 1)', // Occupied
                    'rgba(75, 192, 192, 1)', // Free
                ],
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
                text: `User Status on ${new Date(date).toDateString()}`,
            },
        },
    };

    return (
        <div>
            <Doughnut data={chartData} options={chartOptions} />
        </div>
    );
};

export default DateStatusDoughnutGraph;
