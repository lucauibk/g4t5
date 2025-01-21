import React from "react";

interface ShiftBlockProps {
    title: string;
    startTime: string;
    endTime: string;
    color: string;
}

const ShiftBlock: React.FC<ShiftBlockProps> = ({ title, startTime, endTime, color }) => {
    const lighterColor = `${color}60`; // Transparenz
    return (
        <div
            className="flex items-start rounded-lg shadow-md p-2 h-full"
            style={{
                backgroundColor: lighterColor,
                borderLeft: `4px solid ${color}`,
            }}
        >
            <div className="flex flex-col">
                <p className="font-semibold mb-1 text-customBlack-light">{title}</p>
                <p className="text-sm text-customBlack-light">
                    {startTime} - {endTime}
                </p>
            </div>
        </div>
    );
};

export default ShiftBlock;
