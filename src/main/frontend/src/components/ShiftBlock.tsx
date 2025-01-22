import React from "react";

interface ShiftBlockProps {
    title: string;
    startTime: string;
    endTime: string;
    color: string;
    onClick?: () => void;
}

const ShiftBlock: React.FC<ShiftBlockProps> = ({
                                                   title,
                                                   startTime,
                                                   endTime,
                                                   color,
                                                   onClick,
                                               }) => {
    return (
        <div
            className="flex items-start rounded-lg shadow-md p-2 h-full cursor-pointer"
            style={{
                backgroundColor: `${color}60`, // Semi-transparent background
                borderLeft: `4px solid ${color}`,
            }}
            onClick={onClick}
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
