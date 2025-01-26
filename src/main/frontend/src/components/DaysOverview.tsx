import React, { useState } from "react";

import WeekNavigation from "./WeekNavigation";
import DashGraph from "./DashGraph";
import useUserAndAbsenceData from "../CustomHooks/useUserAndAbsenceData";
import { generateWeekDates } from "../utilities/DateUtil";

/**
 * DaysOverview component
 *
 * This component renders an overview of days for a given week, including navigation to change the week.
 * It displays a graph for each day of the week.
 *
 */
const DaysOverview: React.FC = () => {
    const [currentWeekStart, setCurrentWeekStart] = useState<Date>(
        new Date("2024-12-30")
    );

    const { allUsers, absences, error } = useUserAndAbsenceData();
    const weekDates = generateWeekDates(currentWeekStart);

    /**
     * Changes the current week being viewed.
     *
     * @param {"previous" | "next"} direction - The direction to change the week (previous or next)
     */
    const changeWeek = (direction: "previous" | "next") => {
        const newWeekStart = new Date(currentWeekStart);
        if (direction === "next") {
            newWeekStart.setDate(newWeekStart.getDate() + 7);
        } else {
            newWeekStart.setDate(newWeekStart.getDate() - 7);
        }
        setCurrentWeekStart(newWeekStart);
    };

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    return (
        <div className="mt-10">
            <WeekNavigation currentWeekStart={currentWeekStart} onChangeWeek={changeWeek} />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-4 gap-y-4 bg-blue p-4">
                {weekDates.map((date) => (
                    <div
                        key={date}
                        className="hide-scrollbar pt-10 rounded-lg shadow-2xl  p-6 shadow-custom-white p-20 mr-10"
                    >
                        <DashGraph date={date} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DaysOverview;