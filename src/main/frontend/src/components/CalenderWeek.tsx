import React from "react";
import ShiftBlock from "./ShiftBlock";

interface CalendarWeekProps {
    weekDays: Date[];
    shifts: any[];
    onShiftClick: (shift: any) => void;
}

const CalendarWeek: React.FC<CalendarWeekProps> = ({ weekDays, shifts, onShiftClick }) => {
    const getHours = () => Array.from({ length: 24 }, (_, i) => `${i}:00`);

    /**
     * Filter and render shifts for a given day
     */
    const renderShiftsForDay = (date: Date) => {
        const dayShifts = shifts.filter((shift) => {
            const shiftStart = new Date(shift.startDate);
            return shiftStart.toDateString() === date.toDateString();
        });

        return dayShifts.map((shift) => {
            const start = new Date(shift.startDate);
            const end = new Date(shift.endDate);
            const startHour = start.getHours() + start.getMinutes() / 60;
            const endHour = end.getHours() + end.getMinutes() / 60;
            const duration = endHour - startHour;

            return (
                <div
                    key={shift.id}
                    className="absolute left-1 right-1 m-1 cursor-pointer"
                    style={{
                        top: `${startHour * 50}px`,
                        height: `${duration * 50}px`,
                    }}
                    onClick={() => onShiftClick(shift)}
                >
                    <ShiftBlock
                        title={shift.title || "Shift"}
                        startTime={start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        endTime={end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        color={shift.color}
                    />
                </div>
            );
        });
    };

    return (
        <div className="flex">
            {/* Hours Column */}
            <div className="flex flex-col w-16">
                {getHours().map((hour) => (
                    <div
                        key={hour}
                        className="h-12 border-b border-width-1 border-customWhite-light flex items-center justify-end pr-2 text-customWhite-dark"
                    >
                        {hour}
                    </div>
                ))}
            </div>

            {/* Day Columns */}
            <div className="flex-1 grid grid-cols-7 gap-2">
                {weekDays.map((day) => (
                    <div
                        key={day.toISOString()}
                        className="relative border border-gray-600"
                        style={{ borderColor: "rgba(255, 255, 255, 0.2)" }}
                    >
                        <h3 className="text-center bg-customBlack-middle text-sm font-bold p-1 text-customWhite-middle">
                            {day.toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" })}
                        </h3>
                        <div className="relative">
                            {getHours().map((_, index) => (
                                <div
                                    key={index}
                                    className="h-12 border-b"
                                    style={{
                                        borderColor: "rgba(255, 255, 255, 0.2)",
                                    }}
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
