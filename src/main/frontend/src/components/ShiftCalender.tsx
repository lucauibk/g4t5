import React from "react";
import { format } from "date-fns";

interface ShiftCalendarProps {
    shiftPlans: {
        id: number;
        startDate: string;
        endDate: string;
        users: { id: number; firstName: string; lastName: string }[];
    }[];
    startDate: string;
}

/**
 * ShiftCalendar component
 *
 * This component renders a calendar view of shifts for a given week.
 * It displays shifts for each day of the week starting from the provided start date.
 *
 */
const ShiftCalendar: React.FC<ShiftCalendarProps> = ({ shiftPlans, startDate }) => {
    const renderShifts = (date: Date) => {
        const dayShifts = shiftPlans.filter((shift) => {
            const shiftDate = new Date(shift.startDate);
            return shiftDate.toDateString() === date.toDateString();
        });

        return dayShifts.map((shift) => (
            <div key={shift.id} className="bg-blue-200 text-blue-900 p-2 rounded mb-2">
                <p>
                    {format(new Date(shift.startDate), "HH:mm")} -{" "}
                    {format(new Date(shift.endDate), "HH:mm")}
                </p>
                <p>
                    {shift.users.map((user) => (
                        <span key={user.id}>
                            {user.firstName} {user.lastName}
                        </span>
                    ))}
                </p>
            </div>
        ));
    };

    const weekDays = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        return date;
    });

    return (
        <div className="grid grid-cols-7 gap-4">
            {weekDays.map((day) => (
                <div key={day.toISOString()} className="border p-4">
                    <h3 className="text-lg font-bold">{format(day, "EEEE, dd.MM.yyyy")}</h3>
                    {renderShifts(day)}
                </div>
            ))}
        </div>
    );
};

export default ShiftCalendar;