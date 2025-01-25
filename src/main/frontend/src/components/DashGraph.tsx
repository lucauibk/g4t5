import React, { useEffect, useState, useCallback } from "react";
import DoughnutChart from "./DoughnutChart";
import ShiftsonDay from "./ShiftsonDay";
import {calculateUserStatuses} from "../utilities/UserUtils";
import {fetchAllAvailabilities} from "../utilities/AbsenceCRUD";
import {UserCrud} from "../utilities/UserCrud";
import {Userx} from "../DTO/Userx";

const DateStatusDoughnutGraph: React.FC<{ date: string }> = ({ date }) => {
    const [userStatuses, setUserStatuses] = useState({
        absence: 0,
        occupied: 0,
        free: 0,
    });
    const [freeUsers, setFreeUsers] = useState<Userx[]>([]);
    const [error, setError] = useState<string | null>(null);

    const reloadData = useCallback(async () => {
        try {
            // Abrufen von Abwesenheiten und Benutzerdaten
            const [absences, users] = await Promise.all([
                fetchAllAvailabilities(),
                UserCrud.fetchAllUsers(), // Gibt UserDTO[] zurück
            ]);

            // Benutzer von UserDTO zu Userx konvertieren
            const mappedUsers: Userx[] = users.map((userDTO) => new Userx(userDTO));

            // Benutzerstatus berechnen
            const { statusCounts, freeUsers } = calculateUserStatuses(mappedUsers, absences, date);

            // Zustand aktualisieren
            setUserStatuses(statusCounts);
            setFreeUsers(freeUsers);
        } catch (err) {
            console.error("Fehler beim Laden der Daten:", err);
            setError("Fehler beim Laden der Daten");
        }
    }, [date]);


    useEffect(() => {
        reloadData();
    }, [reloadData]);

    if (error) {
        return <div>Fehler: {error}</div>;
    }

    return (
        <div>
            <DoughnutChart data={userStatuses} date={date} />
            <div className="mt-8">
                <h3 className="text-lg text-customWhite-light  font-semibold mb-10">Freie Mitarbeiter</h3>
                {freeUsers.length > 0 ? (
                    <div className="flex flex-wrap gap-2 ">
                        {freeUsers.map((user) => (
                            <button
                                key={user.id}
                                className="
        relative
        px-4 py-2
        rounded-lg
        border-2 border-red-500
        bg-red-500/20         /* halbtransparenter roter Hintergrund */
        backdrop-blur-md      /* Glas-Effekt */
        shadow
        text-white
        transition-colors
        duration-300
        hover:bg-red-500/30   /* intensiveres Rot beim Hover */
      "
                                draggable
                                onDragStart={(event) =>
                                    event.dataTransfer.setData("application/json", JSON.stringify(user))
                                }
                            >
                                {user.fullName}
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-600">Keine freien Mitarbeiter verfügbar.</p>
                )}
            </div>
            <ShiftsonDay date={date} onDropSuccess={reloadData} />
        </div>
    );
};

export default DateStatusDoughnutGraph;
