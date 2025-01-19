import React, { useEffect, useState, useCallback } from "react";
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

// ChartJS initialisieren
ChartJS.register(CategoryScale, LinearScale, ArcElement, Title, Tooltip, Legend);

interface Props {
    date: string; // z. B. "2025-01-19"
}

const DateStatusDoughnutGraph: React.FC<Props> = ({ date }) => {
    const [userStatuses, setUserStatuses] = useState({
        absence: 0,
        occupied: 0,
        free: 0,
    });
    const [freeUsers, setFreeUsers] = useState<Userx[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Daten neu laden
    const reloadData = useCallback(async () => {
        try {
            console.log("Reloaded");
            // Nur das Datum im Format YYYY-MM-DD (ohne Uhrzeit)
            const targetDateOnly = new Date(date).toISOString().split("T")[0];

            const [absenceResponse, userResponse] = await Promise.all([
                axios.get<Absence[]>("/api/absences"),
                axios.get<Userx[]>("/api/users"),
            ]);
            console.log(absenceResponse, userResponse);

            const absences = absenceResponse.data;
            const users = userResponse.data.map(
                (u) =>
                    new Userx({
                        ...u,
                        // Wichtig: Hier auf occupiedList zugreifen
                        // Falls das Backend den Key "occupiedList" zurückgibt
                        // Sicherheitshalber leeres Array, wenn undefined
                        occupiedList: u.occupiedList || [],
                    })
            );
            console.log(users);

            const freeUsersList: Userx[] = [];
            const statusCounts = users.reduce(
                (acc, user) => {
                    // Abwesenheiten (Absence) nur per Datum vergleichen
                    const isAbsent = absences.some((absence) => {
                        // Falls startDateTime im Backend ebenfalls "YYYY-MM-DD" ist,
                        // könntest du einen reinen Stringvergleich machen,
                        // hier parsen wir es nochmal sicherheitshalber:
                        const absenceDate = new Date(absence.startDateTime)
                            .toISOString()
                            .split("T")[0];
                        return absence.userId === user.id && absenceDate === targetDateOnly;
                    });

                    // Belegt? => user.occupiedList.some(...)
                    const isOccupied = user.occupiedList.some(
                        (occupiedDate) => occupiedDate === targetDateOnly
                    );

                    if (isAbsent) {
                        acc.absence += 1;
                    } else if (isOccupied) {
                        acc.occupied += 1;
                    } else {
                        acc.free += 1;
                        freeUsersList.push(user);
                    }
                    return acc;
                },
                { absence: 0, occupied: 0, free: 0 }
            );

            setUserStatuses(statusCounts);
            setFreeUsers(freeUsersList);
        } catch (err) {
            console.error("Fehler beim Laden der Daten:", err);
            setError("Fehler beim Laden der Daten");
        }
    }, [date]);

    // Beim ersten Rendern oder wenn 'date' sich ändert
    useEffect(() => {
        reloadData();
    }, [reloadData]);

    // Drag-Start für User
    const handleDragStart = (
        event: React.DragEvent<HTMLButtonElement>,
        user: Userx
    ) => {
        event.dataTransfer.setData("application/json", JSON.stringify(user));
        console.log(`Dragging user: ${user.fullName}`);
    };

    // Konfiguration für den Donut-Chart
    const chartData = {
        labels: ["Absence", "Occupied", "Free"],
        datasets: [
            {
                label: "User Status",
                data: [
                    userStatuses.absence,
                    userStatuses.occupied,
                    userStatuses.free,
                ],
                backgroundColor: [
                    "rgba(255, 159, 64, 0.6)", // Abwesenheit
                    "rgba(255, 99, 132, 0.6)", // Besetzt
                    "rgba(75, 192, 192, 0.6)", // Frei
                ],
                borderColor: [
                    "rgba(255, 159, 64, 1)",
                    "rgba(255, 99, 132, 1)",
                    "rgba(75, 192, 192, 1)",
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

    if (error) {
        return <div>Fehler: {error}</div>;
    }

    return (
        <div>
            <Doughnut data={chartData} options={chartOptions} />

            {/* Freie Mitarbeiter */}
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
                                {user.fullName}
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-600">Keine freien Mitarbeiter verfügbar.</p>
                )}
            </div>

            {/* Shifts des Tages: bei Drop ruft ShiftsonDay -> onDropSuccess() -> reloadData() auf */}
            <ShiftsonDay date={date} onDropSuccess={reloadData} />
        </div>
    );
};

export default DateStatusDoughnutGraph;
