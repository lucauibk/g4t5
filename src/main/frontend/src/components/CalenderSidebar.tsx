import React from "react";
import Calendar from "react-calendar";

interface CalendarSidebarProps {
    currentWeek: Date;
    handleCalendarChange: (date: Date) => void;
    departments: any[];
    selectedDepartments: number[];
    toggleDepartment: (id: number) => void;
}

const CalendarSidebar: React.FC<CalendarSidebarProps> = ({
                                                             currentWeek,
                                                             handleCalendarChange,
                                                             departments,
                                                             selectedDepartments,
                                                             toggleDepartment
                                                         }) => {
    return (
        <>

            <div className="flex rounded-lg overflow-hidden justify-center shadow-custom-white p-10 mr-10  ">
                <Calendar
                    value={currentWeek}
                    onChange={(date) => handleCalendarChange(date as Date)}
                    locale="de-DE"
                    className="bg-customBlack-dark text-customWhite-light"
                />
            </div>
            <div className=" shadow-custom-white p-10 mr-10 rounded-lg">
                <div className="flex  justify-center">
                <h3 className="text-lg font-bold ">Departments</h3>
                </div>
                <div>
                <div className="m-10">
                    {departments.map((dep) => (
                        <div key={dep.id} className="flex items-center mb-4">
                            <label
                                htmlFor={`toggle-${dep.id}`}
                                className="flex items-center cursor-pointer"
                            >
                    <span
                        className="w-16 h-8 flex items-center bg-gray-700 rounded-full p-1 transition-colors duration-300 ease-in-out">
                        <input
                            type="checkbox"
                            id={`toggle-${dep.id}`}
                            checked={selectedDepartments.includes(dep.id)}
                            onChange={() => toggleDepartment(dep.id)}
                            className="hidden"
                        />
                        <span
                            className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                                selectedDepartments.includes(dep.id) ? "translate-x-8 bg-red-500" : "translate-x-0 "
                            }`}
                        ></span>
                    </span>
                                <span className="ml-4 text-white">{dep.name}</span>
                            </label>
                        </div>
                    ))}
                </div>
                </div>
            </div>

        </>
    );
};

export default CalendarSidebar;
