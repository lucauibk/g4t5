import React, { useEffect, useState } from "react";
import { format, addWeeks, subWeeks, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import ShiftBlock from "../components/ShiftBlock";
import "../styles/customCalender.css";
import NavbarComponent from "../components/NavbarComponent";
import DepartmentCRUD from "../utilities/DepartmentCRUD";
import ShitplanCRUD from "../utilities/ShitplanCRUD";
import axios from "axios";

const getHours = () => Array.from({ length: 24 }, (_, i) => `${i}:00`);

const Modal: React.FC<{ shift: any; onClose: () => void; onRemoveUser: (userId: number, shiftId: number) => void }> = ({ shift, onClose, onRemoveUser }) => {
    if (!shift) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Schichtdetails</h2>
                <p><strong>Title:</strong> {shift.title || "Shift"}</p>
                <p><strong>Start:</strong> {new Date(shift.startDate).toLocaleString()}</p>
                <p><strong>Ende:</strong> {new Date(shift.endDate).toLocaleString()}</p>
                <p><strong>Mitarbeiter:</strong></p>
                <ul className="list-disc ml-4">
                    {shift.users?.length > 0 ? (
                        shift.users.map((user: any) => (
                            <li key={user.id} className="flex justify-between items-center">
                                <span>{user.firstName} {user.lastName}</span>
                                <button
                                    onClick={() => onRemoveUser(user.id, shift.id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded-md text-sm"
                                >
                                    Entfernen
                                </button>
                            </li>
                        ))
                    ) : (
                        <li>Keine Mitarbeiter zugewiesen</li>
                    )}
                </ul>
                <button
                    onClick={onClose}
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                    Schließen
                </button>
            </div>
        </div>
    );
};

const CalendarWeekView: React.FC = () => {
    const managerId = 2; // Beispiel-Manager-ID
    const [departments, setDepartments] = useState<any[]>([]);
    const [selectedDepartments, setSelectedDepartments] = useState<number[]>([]);
    const [shifts, setShifts] = useState<any[]>([]); // Alle Schichten für die Ansicht
    const [currentWeek, setCurrentWeek] = useState(new Date());
    const [selectedShift, setSelectedShift] = useState<any>(null); // State für die ausgewählte Schicht

    const startOfCurrentWeek = startOfWeek(currentWeek, { weekStartsOn: 1 });
    const endOfCurrentWeek = endOfWeek(currentWeek, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: startOfCurrentWeek, end: endOfCurrentWeek });

    // Lade alle Departments des Managers
    useEffect(() => {
        const loadDepartments = async () => {
            const data = await DepartmentCRUD.fetchDepartmentsForManager(managerId);
            setDepartments(data);
            setSelectedDepartments(data.map((dep: any) => dep.id)); // Alle Departments standardmäßig ausgewählt
        };
        loadDepartments();
    }, []);

    // Lade Schichten basierend auf ausgewählten Departments und aktueller Woche
    useEffect(() => {
        const loadShifts = async () => {
            const promises = selectedDepartments.map((departmentId) =>
                ShitplanCRUD.fetchShiftsForDepartment(departmentId)
            );
            const departmentShiftPlans = await Promise.all(promises);

            // Filtere nur die Shiftpläne, die zur aktuellen Woche gehören
            const shiftsForWeek = departmentShiftPlans.flatMap((shiftPlans: any) => {
                return shiftPlans
                    .filter((plan: any) => {
                        return (
                            new Date(plan.weekStartDate) >= startOfCurrentWeek &&
                            new Date(plan.weekStartDate) <= endOfCurrentWeek
                        );
                    })
                    .flatMap((plan: any) => plan.shifts);
            });

            // Füge Farben basierend auf den Abteilungen hinzu
            const shiftsWithColors = shiftsForWeek.map((shift: any) => {
                const department = departments.find((dep) => dep.id === shift.departmentId);
                return {
                    ...shift,
                    color: department?.color || "#ffffff", // Standardfarbe, falls keine Farbe gefunden wird
                };
            });
            setShifts(shiftsWithColors);
        };

        loadShifts();
    }, [selectedDepartments, currentWeek, departments]);

    const handleCalendarChange = (date: Date) => {
        setCurrentWeek(startOfWeek(date, { weekStartsOn: 1 }));
    };

    const toggleDepartment = (departmentId: number) => {
        setSelectedDepartments((prev) =>
            prev.includes(departmentId) ? prev.filter((id) => id !== departmentId) : [...prev, departmentId]
        );
    };

    const handleShiftClick = (shift: any) => {
        setSelectedShift(shift);
    };

    const handleRemoveUser = async (userId: number, shiftId: number) => {
        try {
            // API-Call, um den Mitarbeiter aus der Schicht zu entfernen
            await axios.post(`/remove/${userId}/from/${shiftId}`);
            console.log(`User ${userId} removed from shift ${shiftId}`);

            // Aktualisiere die Schicht-Daten im State
            setShifts((prevShifts) =>
                prevShifts.map((shift) =>
                    shift.id === shiftId
                        ? { ...shift, users: shift.users.filter((user: any) => user.id !== userId) }
                        : shift
                )
            );

            // Aktualisiere die ausgewählte Schicht, um den gelöschten Benutzer im Modal zu entfernen
            setSelectedShift((prevShift: any) =>
                prevShift?.id === shiftId
                    ? { ...prevShift, users: prevShift.users.filter((user: any) => user.id !== userId) }
                    : prevShift
            );
        } catch (error) {
            console.error(`Failed to remove user ${userId} from shift ${shiftId}:`, error);
        }
    };


    const renderShifts = (date: Date) => {
        const filteredShifts = shifts.filter((shift) => {
            const shiftStart = new Date(shift.startDate);
            return (
                shiftStart.toDateString() === date.toDateString()

            );
        });

        return filteredShifts.map((shift) => {
            const start = new Date(shift.startDate);
            const end = new Date(shift.endDate);
            const startHour = start.getHours() + start.getMinutes() / 60;
            const endHour = end.getHours() + end.getMinutes() / 60;
            const duration = endHour - startHour;

            return (
                <div
                    key={shift.id}
                    className="absolute left-1 right-1 m-1 cursor-pointer"
                    style={{
                        top: `${startHour * 50}px`,
                        height: `${duration * 50}px`,
                    }}
                    onClick={() => handleShiftClick(shift)}
                >
                    <ShiftBlock
                        title={shift.title || "Shift"}
                        startTime={start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        endTime={end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        color={shift.color}
                    />
                </div>
            );
        });
    };

    return (
        <div className="bg-customBlack-light">
            <NavbarComponent />
            <div className="flex bg-customBlack-light text-customWhite-light p-4 min-h-screen">
                {/* Linke Navigation */}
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
                                ></span>
                                    {dep.name}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hauptkalender */}
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-4">
                        <button
                            onClick={() => setCurrentWeek((prev) => subWeeks(prev, 1))}
                            className="bg-customRed-dark text-white px-4 py-2 rounded-md"
                        >
                            Vorherige Woche
                        </button>
                        <h2 className="text-lg font-bold">
                            {format(startOfCurrentWeek, "dd.MM.yyyy")} - {format(endOfCurrentWeek, "dd.MM.yyyy")}
                        </h2>
                        <button
                            onClick={() => setCurrentWeek((prev) => addWeeks(prev, 1))}
                            className="bg-customRed-dark text-white px-4 py-2 rounded-md"
                        >
                            Nächste Woche
                        </button>
                    </div>

                    <div className="flex">
                        <div className="flex flex-col w-16">
                            {getHours().map((hour) => (
                                <div
                                    key={hour}
                                    className="h-12 border-b border-width-1 border-customWhite-light flex items-center justify-end pr-2 text-customWhite-dark"
                                >
                                    {hour}
                                </div>
                            ))}
                        </div>

                        <div className="flex-1 grid grid-cols-7 gap-2">
                            {weekDays.map((day) => (
                                <div
                                    key={day.toISOString()}
                                    className="relative border border-gray-600"
                                    style={{ borderColor: "rgba(255, 255, 255, 0.2)" }}
                                >
                                    <h3 className="text-center bg-customBlack-middle text-sm font-bold p-1 text-customWhite-middle">
                                        {format(day, "EEEE, dd.MM.yyyy")}
                                    </h3>
                                    <div className="relative">
                                        {getHours().map((_, i) => (
                                            <div
                                                key={i}
                                                className="h-12 border-b"
                                                style={{
                                                    borderColor: "rgba(255, 255, 255, 0.2)",
                                                }}
                                            />
                                        ))}
                                        {renderShifts(day)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <Modal shift={selectedShift} onClose={() => setSelectedShift(null)} onRemoveUser={handleRemoveUser} />
        </div>
    );
};

export default CalendarWeekView;
