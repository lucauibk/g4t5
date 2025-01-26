import React from "react";

interface ShiftBlockProps {
    title: string;
    startTime: string;
    endTime: string;
    color: string;
    onClick?: () => void;
}

/**
 * ShiftBlock component
 *
 * This component renders a block representing a shift with a title, start time, end time, and color.
 * It also supports an optional click handler.
 *
 */
const ShiftBlock: React.FC<ShiftBlockProps> = ({
                                                   title,
                                                   startTime,
                                                   endTime,
                                                   color,
                                                   onClick,
                                               }) => {
    return (
        <button
            type="button" // Spezifiziere den Typ des Buttons
            className="flex items-start rounded-lg shadow-md p-2 h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
                backgroundColor: `${color}60`, // Semi-transparent background
                borderLeft: `4px solid ${color}`,
            }}
            onClick={onClick}
        >
            <div className="flex flex-col">
                <p className="font-semibold mb-1 text-customBlack-light">{title}</p>
                <p className="text-sm text-customBlack-dark">
                    {startTime} - {endTime}
                </p>
            </div>
        </button>
    );
};

export default ShiftBlock;
