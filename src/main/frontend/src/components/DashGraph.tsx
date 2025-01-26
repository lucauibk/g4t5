import React, { useEffect, useState, useCallback } from "react";
import DoughnutChart from "./DoughnutChart";
import ShiftsonDay from "./ShiftsonDay";
import { calculateUserStatuses } from "../utilities/UserUtils";
import { fetchAllAvailabilities } from "../utilities/AbsenceCRUD";
import { UserCrud } from "../utilities/UserCrud";
import { Userx } from "../DTO/Userx";

/**
 * DateStatusDoughnutGraph component
 *
 * This component renders a doughnut chart displaying user statuses (absence, occupied, free) for a given date.
 * It also lists free users and allows dragging them to assign shifts.
 *
 */
const DateStatusDoughnutGraph: React.FC<{ date: string }> = ({ date }) => {
    const [userStatuses, setUserStatuses] = useState({
        absence: 0,
        occupied: 0,
        free: 0,
    });
    const [freeUsers, setFreeUsers] = useState<Userx[]>([]);
    const [error, setError] = useState<string | null>(null);


    /**
     * Reloads data by fetching availabilities and user data, then calculates user statuses.
     */
    const reloadData = useCallback(async () => {
        try {
            // Fetch availabilities and user data
            const [absences, users] = await Promise.all([
                fetchAllAvailabilities(),
                UserCrud.fetchAllUsers(), // Returns UserDTO[]
            ]);

            // Convert users from UserDTO to Userx
            const mappedUsers: Userx[] = users.map((userDTO) => new Userx(userDTO));

            // Calculate user statuses
            const { statusCounts, freeUsers } = calculateUserStatuses(mappedUsers, absences, date);

            // Update state
            setUserStatuses(statusCounts);
            setFreeUsers(freeUsers);
        } catch (err) {
            console.error("Error loading data:", err);
            setError("Error loading data");
        }
    }, [date]);

    useEffect(() => {
        reloadData();
    }, [reloadData]);

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <DoughnutChart data={userStatuses} date={date} />
            <div className="mt-8">
                <h3 className="text-lg text-customWhite-light font-semibold mb-10">Free Employees</h3>
                {freeUsers.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {freeUsers.map((user) => (
                            <button
                                key={user.id}
                                className="
                                    relative
                                    px-4 py-2
                                    rounded-lg
                                    border-2 border-red-500
                                    bg-red-500/20
                                    backdrop-blur-md
                                    shadow
                                    text-white
                                    transition-colors
                                    duration-300
                                    hover:bg-red-500/30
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
                    <p className="text-gray-600">No free employees available.</p>
                )}
            </div>
            <ShiftsonDay date={date} onDropSuccess={reloadData} />
        </div>
    );
};

export default DateStatusDoughnutGraph;