import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import axios from "axios";
import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx";
import ShiftsonDay from "./ShiftsonDay";

// Initialisiere Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

interface Props {
    date: string; // Das ausgewählte Datum
}

const DateStatusDoughnutGraph: React.FC<Props> = ({ date }) => {
    const [userStatuses, setUserStatuses] = useState<{
        absence: number;
        occupied: number;
        free: number;
    }>({
        absence: 0,
        occupied: 0,
        free: 0,
    });
    const [freeUsers, setFreeUsers] = useState<Userx[]>([]); // Liste freier Mitarbeiter
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const targetDate = new Date(date);

                // Abwesenheiten laden
                const absenceResponse = await axios.get<Absence[]>("/api/absences");
                const absences = absenceResponse.data;

                // Nutzer laden
                const userResponse = await axios.get<Userx[]>("/api/users");
                const users = userResponse.data.map((user) => ({
                    ...user,
                    occupied: user.occupied || [], // Initialisiere occupied, falls es fehlt
                }));

                const freeUsersList: Userx[] = [];
                const statusCounts = users.reduce<{
                    absence: number;
                    occupied: number;
                    free: number;
                }>(
                    (acc, user) => {
                        const isAbsent = absences.some(
                            (absence) =>
                                absence.userId === user.id &&
                                new Date(absence.startDateTime).toDateString() ===
                                targetDate.toDateString()
                        );

                        const isOccupied = user.occupied.map(String).some((occupiedDate) =>
                            new Date(occupiedDate).toDateString() === targetDate.toDateString()
                        );

                        if (isAbsent) {
                            acc.absence += 1;
                        } else if (isOccupied) {
                            acc.occupied += 1;
                        } else {
                            acc.free += 1;
                            const userObj: Userx = new Userx({
                                ...user,
                                occupied: user.occupied.map(String), // Stelle sicher, dass occupied korrekt typisiert ist
                            });

                            freeUsersList.push(userObj);
                        }

                        return acc;
                    },
                    { absence: 0, occupied: 0, free: 0 }
                );

                setUserStatuses(statusCounts);
                setFreeUsers(freeUsersList); // Setze die Liste freier Mitarbeiter
            } catch (err) {
                console.error("Fehler beim Laden der Daten:", err);
                setError("Fehler beim Laden der Daten");
            }
        };

        loadData();
    }, [date]);

    // Drag-and-Drop starten
    const handleDragStart = (
        event: React.DragEvent<HTMLButtonElement>,
        user: Userx
    ) => {
        event.dataTransfer.setData("application/json", JSON.stringify(user));
        console.log(`Dragging user: ${user.firstName} ${user.lastName}`);
    };

    if (error) {
        return <div>Fehler: {error}</div>;
    }

    if (
        userStatuses.absence === 0 &&
        userStatuses.occupied === 0 &&
        userStatuses.free === 0
    ) {
        return <div>Keine Daten verfügbar</div>;
    }

    const chartData = {
        labels: ["Absence", "Occupied", "Free"],
        datasets: [
            {
                label: "User Status",
                data: [userStatuses.absence, userStatuses.occupied, userStatuses.free],
                backgroundColor: [
                    "rgba(255, 159, 64, 0.6)", // Abwesenheit
                    "rgba(255, 99, 132, 0.6)", // Besetzt
                    "rgba(75, 192, 192, 0.6)", // Frei
                ],
                borderColor: [
                    "rgba(255, 159, 64, 1)", // Abwesenheit
                    "rgba(255, 99, 132, 1)", // Besetzt
                    "rgba(75, 192, 192, 1)", // Frei
                ],
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: `User Status am ${new Date(date).toLocaleDateString("de-DE")}`,
            },
        },
    };

    return (
        <div>
            <Doughnut data={chartData} options={chartOptions} />

            <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Freie Mitarbeiter</h3>
                {freeUsers.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {freeUsers.map((user) => (
                            <button
                                key={user.id}
                                className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
                                draggable
                                onDragStart={(event) => handleDragStart(event, user)}
                            >
                                {user.firstName} {user.lastName}
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-600">Keine freien Mitarbeiter verfügbar.</p>
                )}
            </div>

            <div>
                <ShiftsonDay date={date} />
            </div>
        </div>
    );
};

export default DateStatusDoughnutGraph;
