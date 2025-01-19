import React, { useState } from "react";
import NavbarComponent from "../components/NavbarComponent";
import PreviousShiftplans from "../components/PreviousShiftplans";

const CreateShiftplan: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
    const [startDate, setStartDate] = useState("2025-01-01"); // State for the week start date
    const [departmentId, setDepartmentId] = useState(1); // State for the department ID

    return (
        <div>
            <div>
                <NavbarComponent />
            </div>
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                {/* Input for Start Date */}
                <div className="flex items-center gap-2">
                    <label htmlFor="startDate" className="text-lg font-medium">Start Date:</label>
                    <input
                        type="date"
                        id="startDate"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)} // Update startDate
                        className="px-2 py-1 border rounded"
                    />
                </div>

                {/* Input for Department ID */}
                <div className="flex items-center gap-2">
                    <label htmlFor="departmentId" className="text-lg font-medium">Department ID:</label>
                    <input
                        type="number"
                        id="departmentId"
                        value={departmentId}
                        onChange={(e) => setDepartmentId(Number(e.target.value))} // Update departmentId
                        className="px-2 py-1 border rounded"
                    />
                </div>

                {/* Open Modal Button */}
                <button
                    onClick={() => setIsModalOpen(true)} // Open the modal
                    className="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
                >
                    Open Shiftplans
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-[90vw] h-[90vh] relative flex flex-col">
                        {/* Close Button */}
                        <button
                            onClick={() => setIsModalOpen(false)} // Close the modal
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>

                        {/* Title */}
                        <h2 className="text-xl font-bold mb-4">Shiftplans for Department {departmentId}</h2>

                        {/* Previous Shiftplans Component */}
                        <div className="overflow-auto flex-grow">
                            <PreviousShiftplans startDate={startDate} departmentId={departmentId} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CreateShiftplan;
