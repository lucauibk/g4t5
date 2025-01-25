import React from 'react';

import {Shift} from "../DTO/Shift";
import {ShiftPlan} from "../DTO/ShiftPlan";

interface ShiftPlanDisplayProps {
    shiftPlan: ShiftPlan;
    shifts: Shift[];
}

/**
 * ShiftPlanDisplay component
 *
 * This component displays the details of a shift plan and its associated shifts.
 *
 */
const ShiftPlanDisplay: React.FC<ShiftPlanDisplayProps> = ({ shiftPlan, shifts }) => {
    return (
        <div className="shift-plan-container">
            <h2>Shift Plan Overview</h2>
            <div className="shift-plan-details">
                <p><strong>Status:</strong> {shiftPlan.status.join(', ')}</p>
                <p><strong>Week Starting:</strong> {shiftPlan.weekStartDate}</p>
                <p><strong>Department ID:</strong> {shiftPlan.departmentId}</p>
                <h3>Shifts</h3>
                <ul className="shift-list">
                    {shifts.map(shift => (
                        <li key={shift.id} className="shift-item">
                            <strong>Shift ID:</strong> {shift.id} |
                            <strong> Start:</strong> {new Date(shift.startDate).toLocaleString()} |
                            <strong> End:</strong> {new Date(shift.endDate).toLocaleString()} |
                            <strong> Employees:</strong> {shift.users.join(', ')}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ShiftPlanDisplay;