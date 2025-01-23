import React from "react";
import { Shift } from "../DTO/Shift";

interface ShiftListProps {
    department: string;
    shifts: Shift[];
    onDrop: (event: React.DragEvent<HTMLDivElement>, shiftId: number) => void;
    onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
}

const ShiftList: React.FC<ShiftListProps> = ({ department, shifts, onDrop, onDragOver }) => {
    return (
        <div>
            <h4 className="text-lg font-bold mb-2">{department}</h4>
            <div className="grid grid-cols-1 gap-4">
                {shifts.map((shift) => (
                    <div
                        key={shift.id}
                        className="border border-gray-300 rounded-lg p-4 shadow-md bg-white"
                        onDrop={(event) => onDrop(event, shift.id!)}
                        onDragOver={onDragOver}
                    >
                        <p>
                            <span className="font-bold">Time:</span>{" "}
                            {new Date(shift.startDate).toLocaleTimeString()} -{" "}
                            {new Date(shift.endDate).toLocaleTimeString()}
                        </p>
                        <p>
                            <span className="font-bold">Shift ID:</span> {shift.id}
                        </p>
                        <div className="mt-2 bg-gray-100 p-2 rounded">
                            <p className="text-gray-500 text-sm">Drop a user here</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShiftList;
