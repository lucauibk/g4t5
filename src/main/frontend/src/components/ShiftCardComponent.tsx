import React, { useState } from "react";
import { Shift } from "../DTO/Shift";

interface ShiftCardProps {
    shift: Shift;
}

const ShiftCard: React.FC<ShiftCardProps> = ({ shift }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="shift-card" onClick={() => setExpanded(!expanded)}>
            <p><strong>Start:</strong> {new Date(shift.startDate).toLocaleDateString()}</p>
            <p><strong>End:</strong> {new Date(shift.endDate).toLocaleDateString()}</p>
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
