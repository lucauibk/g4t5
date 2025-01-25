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
        <div className="flex justify-center items-center mb-4">
            <div className="group mr-10">
                <button
                    onClick={() => onChangeWeek("previous")}
                    className="btn-fancy"
                >
                    <span className="btn-fancy-content"> prev </span>
                </button>
            </div>
            <h2 className="text-lg text-customWhite-light font-semibold">
                Week of {currentWeekStart.toISOString().split("T")[0]}
            </h2>
            <div className="group ml-10">
                <button
                    onClick={() => onChangeWeek("next")}
                    className="btn-fancy"
                >
                    <span className="btn-fancy-content"> prev </span>
                </button>
            </div>
        </div>
    );
};

export default WeekNavigation;
