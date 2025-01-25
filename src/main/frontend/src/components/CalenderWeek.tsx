import React from "react";
import ShiftBlock from "./ShiftBlock";

/**
 * Props for the CalendarWeek component
 * @typedef {Object} CalendarWeekProps
 * @property {Date[]} weekDays - Array of dates representing the days of the week
 * @property {Array} shifts - Array of shift objects
 * @property {Function} onShiftClick - Function to handle shift click events
 */
interface CalendarWeekProps {
    weekDays: Date[];
    shifts: any[];
    onShiftClick: (shift: any) => void;
}

/**
 * CalendarWeek component
 *
 * This component renders a weekly calendar view with shifts.
 *
 * @component
 * @param {CalendarWeekProps} props - The component props
 * @returns {JSX.Element} The rendered CalendarWeek component
 */
const CalendarWeek: React.FC<CalendarWeekProps> = ({ weekDays, shifts, onShiftClick }) => {
    const getHours = () => Array.from({ length: 24 }, (_, i) => `${i}:00`);

    /**
     * Filter and render shifts for a given day
     *
     */
    const renderShiftsForDay = (date: Date) => {
        const dayShifts = shifts.filter((shift) => {
            const shiftStart = new Date(shift.startDate);
            const shiftEnd = new Date(shift.endDate);

            // Check if the shift partially or completely falls on the current day
            return (
                shiftStart.toDateString() === date.toDateString() ||
                shiftEnd.toDateString() === date.toDateString()
            );
        });

        return dayShifts.map((shift) => {
            const shiftStart = new Date(shift.startDate);
            const shiftEnd = new Date(shift.endDate);

            // Calculate start and end time in hours
            const startHour = shiftStart.getHours() + shiftStart.getMinutes() / 60;
            const endHour = shiftEnd.getHours() + shiftEnd.getMinutes() / 60;

            // Check if the shift goes overnight
            const isOvernight = shiftStart.toDateString() !== shiftEnd.toDateString();

            if (isOvernight) {
                // Part 1: For the original day
                if (shiftStart.toDateString() === date.toDateString()) {
                    return (
                        <div
                            key={`${shift.id}-part1`}
                            className="absolute left-1 right-1 m-1 cursor-pointer"
                            style={{
                                top: `${startHour * 50}px`,
                                height: `${(24 - startHour) * 50}px`,
                            }}
                            onClick={() => onShiftClick(shift)}
                        >
                            <ShiftBlock
                                title={shift.title || "Shift"}
                                startTime={shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                endTime="23:59"
                                color={shift.color}
                            />
                        </div>
                    );
                }

                // Part 2: For the next day
                if (shiftEnd.toDateString() === date.toDateString()) {
                    return (
                        <div
                            key={`${shift.id}-part2`}
                            className="absolute left-1 right-1 m-1 cursor-pointer"
                            style={{
                                top: `0px`,
                                height: `${endHour * 50}px`,
                            }}
                            onClick={() => onShiftClick(shift)}
                        >
                            <ShiftBlock
                                title={shift.title || "Shift"}
                                startTime="00:00"
                                endTime={shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                color={shift.color}
                            />
                        </div>
                    );
                }
            }

            // Standard case: Shift within a single day
            return (
                <div
                    key={shift.id}
                    className="absolute left-1 right-1 m-1 cursor-pointer"
                    style={{
                        top: `${startHour * 50}px`,
                        height: `${(endHour - startHour) * 50}px`,
                    }}
                    onClick={() => onShiftClick(shift)}
                >
                    <ShiftBlock
                        title={shift.title || "Shift"}
                        startTime={shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        endTime={shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        color={shift.color}
                    />
                </div>
            );
        });
    };

    return (
        <div className="flex ">
            {/* Hours Column */}
            <div className="flex flex-col w-40 ">
                {getHours().map((hour) => (
                    <div
                        key={hour}
                        className="h-12 border-b-2 border-customBlack-dark flex items-center justify-end pr-2 text-customWhite-dark"
                    >
                        {hour}
                    </div>
                ))}
            </div>

            {/* Day Columns */}
            <div className="flex-1 grid grid-cols-7 ">
                {weekDays.map((day) => (
                    <div
                        key={day.toISOString()}
                        className="relative border-4 border-customBlack-dark"
                    >
                        <h3 className="text-center text-xl border border-customBlack-dark font-bold p-1 text-customWhite-middle">
                            {day.toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" })}
                        </h3>
                        <div className="relative">
                            {getHours().map((_, index) => (
                                <div
                                    key={index}
                                    className="h-12 border-b border-customBlack-dark"
                                />
                            ))}
                            {renderShiftsForDay(day)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarWeek;