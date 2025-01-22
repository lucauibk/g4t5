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
        <div className="w-1/4 mr-4">
            <h2 className="text-lg font-bold mb-2">Kalender</h2>
            <div className="rounded-lg overflow-hidden shadow-lg">
                <Calendar
                    value={currentWeek}
                    onChange={(date) => handleCalendarChange(date as Date)}
                    locale="de-DE"
                    className="bg-customBlack-dark text-customWhite-light"
                />
            </div>

            <h3 className="text-lg font-bold mt-4">Departments</h3>
            <div className="mt-2">
                {departments.map((dep) => (
                    <div key={dep.id} className="flex items-center mb-2">
                        <input
                            type="checkbox"
                            id={`department-${dep.id}`}
                            checked={selectedDepartments.includes(dep.id)}
                            onChange={() => toggleDepartment(dep.id)}
                            className="mr-2"
                        />
                        <label htmlFor={`department-${dep.id}`} className="flex items-center">
              <span
                  className="w-4 h-4 inline-block mr-2 rounded"
                  style={{ backgroundColor: dep.color }}
              />
                            {dep.name}
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarSidebar;
