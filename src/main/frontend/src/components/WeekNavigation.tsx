import React from "react";

interface WeekNavigationProps {
    currentWeekStart: Date;
    onChangeWeek: (direction: "previous" | "next") => void;
}

const WeekNavigation: React.FC<WeekNavigationProps> = ({
                                                           currentWeekStart,
                                                           onChangeWeek,
                                                       }) => {
    return (
        <div className="flex justify-between items-center mb-4">
            <button
                onClick={() => onChangeWeek("previous")}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
            >
                Previous Week
            </button>
            <h2 className="text-lg font-semibold">
                Week of {currentWeekStart.toISOString().split("T")[0]}
            </h2>
            <button
                onClick={() => onChangeWeek("next")}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
            >
                Next Week
            </button>
        </div>
    );
};

export default WeekNavigation;
