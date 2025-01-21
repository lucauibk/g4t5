import React, { useState, useEffect } from "react";

import ShiftList from "./ShiftList";

import {Shift} from "../DTO/Shift";
import {fetchShifts} from "../utilities/ShiftCrud";
import {fetchShiftPlans} from "../utilities/ShitplanCRUD";
import {filterShiftsByDate, groupShiftsByDepartment} from "../utilities/ShiftUtils";
import {useDragAndDrop} from "../CustomHooks/useDragAndDrop";

interface Props {
    date: string;
    onDropSuccess?: () => void;
}

const ShiftsonDay: React.FC<Props> = ({ date, onDropSuccess }) => {
    const [shiftsByDepartment, setShiftsByDepartment] = useState<Record<string, Shift[]>>({});
    const { handleDrop, allowDrop } = useDragAndDrop(() => loadShifts(),onDropSuccess);

    const loadShifts = async () => {
        const shifts = await fetchShifts();
        const shiftPlans = await fetchShiftPlans();
        const filteredShifts = filterShiftsByDate(shifts, date);
        const groupedShifts = groupShiftsByDepartment(filteredShifts, shiftPlans);
        setShiftsByDepartment(groupedShifts);
    };

    useEffect(() => {
        loadShifts();
    }, [date]);

    return (
        <div>
            <h3 className="text-xl font-semibold mb-4">
                Shifts on {new Date(date).toDateString()}
            </h3>
            {Object.keys(shiftsByDepartment).length > 0 ? (
                Object.entries(shiftsByDepartment).map(([department, shifts]) => (
                    <ShiftList
                        key={department}
                        department={department}
                        shifts={shifts}
                        onDrop={(event, shiftId) => handleDrop(event, shiftId, date)}
                        onDragOver={allowDrop}
                    />
                ))
            ) : (
                <p className="text-gray-600">No shifts available for this date.</p>
            )}
        </div>
    );
};

export default ShiftsonDay;
