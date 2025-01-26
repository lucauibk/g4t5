import React from "react";
import ShiftBlock from "./ShiftBlock";

/**
 * Typen für die CalendarWeek-Komponente
 */
interface Department {
    id: number;
    name: string;
}

interface ShiftPlan {
    id: number;
    departmentId: number;
    weekStartDate: string;
    status: string[];
}

interface Shift {
    id: number;
    title: string;
    startDate: string;
    endDate: string;
    color: string;
    departmentId: number;
    shiftPlanId: number;
}

interface CalendarWeekProps {
    weekDays: Date[];
    shifts: Shift[];
    onShiftClick: (shift: Shift) => void;
}

/**
 * CalendarWeek component
 *
 * This component renders a weekly calendar view with shifts.
 *
 */
const CalendarWeek: React.FC<CalendarWeekProps> = ({ weekDays, shifts, onShiftClick }) => {
    /**
     * Generiert eine Liste von Stunden für die Anzeige
     */
    const getHours = () => Array.from({ length: 24 }, (_, i) => `${i}:00`);

    /**
     * Filter und rendere Schichten für einen gegebenen Tag
     *
     * @param {Date} date - Das Datum des zu rendernden Tages
     * @returns {JSX.Element[]} Die gerenderten Schichten für den Tag
     */
    const renderShiftsForDay = (date: Date): JSX.Element[] => {
        const dayShifts = shifts.filter((shift) => {
            const shiftStart = new Date(shift.startDate);
            const shiftEnd = new Date(shift.endDate);

            // Überprüfen, ob die Schicht teilweise oder vollständig an diesem Tag stattfindet
            return (
                shiftStart.toDateString() === date.toDateString() ||
                shiftEnd.toDateString() === date.toDateString()
            );
        });

        return dayShifts.map((shift) => {
            const shiftStart = new Date(shift.startDate);
            const shiftEnd = new Date(shift.endDate);

            // Berechne Start- und Endzeit in Stunden
            const startHour = shiftStart.getHours() + shiftStart.getMinutes() / 60;
            const endHour = shiftEnd.getHours() + shiftEnd.getMinutes() / 60;

            // Überprüfen, ob die Schicht über Mitternacht geht
            const isOvernight = shiftStart.toDateString() !== shiftEnd.toDateString();

            if (isOvernight) {
                // Teil 1: Für den ursprünglichen Tag
                if (shiftStart.toDateString() === date.toDateString()) {
                    return (
                        <button
                            key={`${shift.id}-part1`}
                            className="absolute left-1 right-1 m-1 cursor-pointer focus:outline-none"
                            style={{
                                top: `${startHour * 50}px`,
                                height: `${(24 - startHour) * 50}px`,
                                backgroundColor: shift.color,
                            }}
                            onClick={() => onShiftClick(shift)}
                            aria-label={`${shift.title} von ${shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} bis 23:59`}
                        >
                            <ShiftBlock
                                title={shift.title || "Shift"}
                                startTime={shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                endTime="23:59"
                                color={shift.color}
                            />
                        </button>
                    );
                }

                // Teil 2: Für den nächsten Tag
                if (shiftEnd.toDateString() === date.toDateString()) {
                    return (
                        <button
                            key={`${shift.id}-part2`}
                            className="absolute left-1 right-1 m-1 cursor-pointer focus:outline-none"
                            style={{
                                top: `0px`,
                                height: `${endHour * 50}px`,
                                backgroundColor: shift.color,
                            }}
                            onClick={() => onShiftClick(shift)}
                            aria-label={`${shift.title} von 00:00 bis ${shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
                        >
                            <ShiftBlock
                                title={shift.title || "Shift"}
                                startTime="00:00"
                                endTime={shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                color={shift.color}
                            />
                        </button>
                    );
                }
            }

            // Standardfall: Schicht innerhalb eines einzigen Tages
            return (
                <button
                    key={shift.id}
                    className="absolute left-1 right-1 m-1 cursor-pointer focus:outline-none"
                    style={{
                        top: `${startHour * 50}px`,
                        height: `${(endHour - startHour) * 50}px`,
                        backgroundColor: shift.color,
                    }}
                    onClick={() => onShiftClick(shift)}
                    aria-label={`${shift.title} von ${shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} bis ${shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
                >
                    <ShiftBlock
                        title={shift.title || "Shift"}
                        startTime={shiftStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        endTime={shiftEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        color={shift.color}
                    />
                </button>
            );
        });
    };

    return (
        <div className="flex ">
            {/* Stunden-Spalte */}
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

            {/* Tages-Spalten */}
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
