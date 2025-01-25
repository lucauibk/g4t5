import React, { useState } from "react";
import { Shift } from "../DTO/Shift";

interface ShiftCardProps {
    shift: Shift;
}

const ShiftCard: React.FC<ShiftCardProps> = ({ shift }) => {
    const [expanded, setExpanded] = useState(false);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isToday = (date: string) => {
        const shiftDate = new Date(date);
        shiftDate.setHours(0, 0, 0, 0);
        return shiftDate.getTime() === today.getTime();
    };

    const highlightClass = isToday(shift.startDate) ? "highlight" : "";

    return (
        <div
            className={`shift-card ${highlightClass}`}
            onClick={() => setExpanded(!expanded)}
        >
            <p>
                <strong>Start:</strong> {new Date(shift.startDate).toLocaleString()}
            </p>
            <p>
                <strong>End:</strong> {new Date(shift.endDate).toLocaleString()}
            </p>
            {expanded && (
                <div>
                    <strong>Employees:</strong>
                    <ul>
                        {shift.users.map((user) => (
                            <li key={user.id}>{user.firstName} {user.lastName}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ShiftCard;
