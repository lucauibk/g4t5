import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx";

export const calculateUserStatuses = (
    users: Userx[],
    absences: Absence[],
    date: string
) => {
    const targetDate = new Date(date).toISOString().split("T")[0];
    const freeUsers: Userx[] = [];

    const statusCounts = users.reduce(
        (acc, user) => {
            const isAbsent = absences.some((absence) => {
                const absenceDate = new Date(absence.startDateTime)
                    .toISOString()
                    .split("T")[0];
                return absence.userId === user.id && absenceDate === targetDate;
            });

            const isOccupied = user.occupiedList.some(
                (occupiedDate) => occupiedDate === targetDate
            );

            if (isAbsent) {
                acc.absence += 1;
            } else if (isOccupied) {
                acc.occupied += 1;
            } else {
                acc.free += 1;
                freeUsers.push(user);
            }
            return acc;
        },
        { absence: 0, occupied: 0, free: 0 }
    );

    return { statusCounts, freeUsers };
};
