import { Absence } from "../DTO/Absence";

export const sortAvailabilitiesByEndDate = (availabilities: Absence[]): Absence[] => {
    return [...availabilities].sort(
        (a, b) =>
            new Date(b.endDateTime).getTime() - new Date(a.endDateTime).getTime()
    );
};
