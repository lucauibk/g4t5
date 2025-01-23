import React, { useEffect, useState } from "react";
import { format, addWeeks, subWeeks, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import NavbarComponent from "../components/NavbarComponent";
import DepartmentCRUD from "../utilities/DepartmentCRUD";
import ShitplanCRUD from "../utilities/ShitplanCRUD";
import axios from "axios";
import CalendarSidebar from "../components/CalenderSidebar";
import CalendarWeek from "../components/CalenderWeek";
import Modal from "../components/Modal";
import "../styles/customCalender.css"
import AddShiftModal from "../components/AddShiftModal";
import {useUser} from "../Contexts/AuthenticatedUserContext";

// Child Components


const CalendarWeekView: React.FC = () => {
    const managerId = 2; // Beispiel-Manager-ID
    const [departments, setDepartments] = useState<any[]>([]);
    const [selectedDepartments, setSelectedDepartments] = useState<number[]>([]);
    const [shifts, setShifts] = useState<any[]>([]);
    const [currentWeek, setCurrentWeek] = useState(new Date());
    const [selectedShift, setSelectedShift] = useState<any>(null);
    const {currentUser} = useUser();
    // Calculate start/end of the current week
    const startOfCurrentWeek = startOfWeek(currentWeek, { weekStartsOn: 1 });
    const endOfCurrentWeek = endOfWeek(currentWeek, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: startOfCurrentWeek, end: endOfCurrentWeek });
    const [isAddShiftModalOpen, setIsAddShiftModalOpen] = useState(false);
    const [shiftPlans, setShiftPlans] = useState<any[]>([]); // Speichert alle ShiftPläne





    /**
     * Fetch all departments for the manager
     */
    useEffect(() => {
        const loadDepartments = async () => {
            if (!currentUser?.id) {
                console.error("User ID is undefined");
                return; // Prevent further execution if `currentUser?.id` is undefined
            }

            const data = await DepartmentCRUD.fetchDepartmentsForManager(currentUser?.id);
            setDepartments(data);
            setSelectedDepartments(data.map((dep: any) => dep.id)); // Initially select all departments
        };
        loadDepartments();
    }, []);

    /**
     * Fetch shifts for the selected departments and current week
     */
    useEffect(() => {
        const loadShiftsAndPlans = async () => {
            if (!selectedDepartments.length) {
                setShifts([]);
                setShiftPlans([]);
                return;
            }

            const promises = selectedDepartments.map((departmentId) =>
                ShitplanCRUD.fetchShiftsForDepartment(departmentId)
            );

            const departmentShiftPlans = await Promise.all(promises);

            // Behalte alle ShiftPläne und ihre zugehörigen Schichten
            setShiftPlans(departmentShiftPlans);

            const shiftsForWeek = departmentShiftPlans.flatMap((shiftPlans: any) =>
                shiftPlans
                    .filter((plan: any) => {
                        return (
                            new Date(plan.weekStartDate) >= startOfCurrentWeek &&
                            new Date(plan.weekStartDate) <= endOfCurrentWeek
                        );
                    })
                    .flatMap((plan: any) => plan.shifts)
            );

            // Füge Farben hinzu
            const shiftsWithColors = shiftsForWeek.map((shift: any) => {
                const department = departments.find((dep) => dep.id === shift.departmentId);
                return {
                    ...shift,
                    color: department?.color || "#ffffff",
                };
            });

            setShifts(shiftsWithColors);
        };

        loadShiftsAndPlans();
    }, [selectedDepartments, currentWeek, departments]);

    /**
     * Handlers
     */
    const handleCalendarChange = (date: Date) => {
        setCurrentWeek(startOfWeek(date, { weekStartsOn: 1 }));
    };

    const handlePrevWeek = () => {
        setCurrentWeek((prev) => subWeeks(prev, 1));
    };

    const handleNextWeek = () => {
        setCurrentWeek((prev) => addWeeks(prev, 1));
    };

    const toggleDepartment = (departmentId: number) => {
        setSelectedDepartments((prev) =>
            prev.includes(departmentId) ? prev.filter((id) => id !== departmentId) : [...prev, departmentId]
        );
    };

    const handleShiftClick = (shift: any) => {
        setSelectedShift(shift);
    };
    const handleAddShift = async (newShift: any) => {
        try {
            console.log(newShift)
            const response = await axios.post(`/api/shiftPlans/${newShift.shiftPlanId}/addShift`, newShift,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
            setShifts((prevShifts) => [...prevShifts, response.data]);
            setIsAddShiftModalOpen(false);
        } catch (error) {
            console.error("Failed to add shift:", error);
        }
    };

    const handleRemoveUser = async (userId: number, shiftId: number, date: string) => {
        try {
            // 1. Remove user from shift
            await axios.delete(`/api/shift/remove/${userId}/from/${shiftId}`);

            // 2. Update local state to reflect removal
            setShifts((prevShifts) =>
                prevShifts.map((shift) =>
                    shift.id === shiftId
                        ? { ...shift, users: shift.users.filter((user: any) => user.id !== userId) }
                        : shift
                )
            );

            // 3. Remove the occupied date from user
            await axios.delete(`/api/users/occupied/${userId}`, {
                data: date,
                headers: {
                    "Content-Type": "text/plain",
                },
            });

            // 4. Update modal data if open
            setSelectedShift((prevShift: any) =>
                prevShift?.id === shiftId
                    ? { ...prevShift, users: prevShift.users.filter((user: any) => user.id !== userId) }
                    : prevShift
            );
        } catch (error) {
            console.error(`Failed to remove user ${userId} from shift ${shiftId}:`, error);
        }
    };

    const handleRemoveShift = async (shiftPlanId: number, shiftId: number) => {
        try {
            // 1. Remove the entire shift
            await axios.delete(`/api/shiftPlans/${shiftPlanId}/remove/${shiftId}`);

            // 2. Update local state
            setShifts((prevShifts) => prevShifts.filter((shift) => shift.id !== shiftId));

            // 3. Close the modal
            setSelectedShift(null);
        } catch (error) {
            console.error(`Failed to remove shift ${shiftId} from shift plan ${shiftPlanId}:`, error);
        }
    };

    return (
        <div className="bg-customBlack-light min-h-screen">
            <NavbarComponent/>
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={() => setIsAddShiftModalOpen(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md shadow-md"
                >
                    Schicht Hinzufügen
                </button>
            </div>

            <div className="flex bg-customBlack-light text-customWhite-light p-4">
                {/* --- SIDEBAR --- */}
                <CalendarSidebar
                    currentWeek={currentWeek}
                    handleCalendarChange={handleCalendarChange}
                    departments={departments}
                    selectedDepartments={selectedDepartments}
                    toggleDepartment={toggleDepartment}
                />

                {/* --- MAIN CALENDAR CONTENT --- */}
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={handlePrevWeek} className="bg-customRed-dark text-white px-4 py-2 rounded-md">
                            Vorherige Woche
                        </button>
                        <h2 className="text-lg font-bold">
                            {format(startOfCurrentWeek, "dd.MM.yyyy")} - {format(endOfCurrentWeek, "dd.MM.yyyy")}
                        </h2>
                        <button onClick={handleNextWeek} className="bg-customRed-dark text-white px-4 py-2 rounded-md">
                            Nächste Woche
                        </button>
                    </div>

                    <CalendarWeek
                        weekDays={weekDays}
                        shifts={shifts}
                        onShiftClick={handleShiftClick}
                    />
                </div>
            </div>

            {/* --- MODAL --- */}
            <Modal
                shift={selectedShift}
                onClose={() => setSelectedShift(null)}
                onRemoveUser={handleRemoveUser}
                onRemoveShift={handleRemoveShift}
            />


            {/* Modal zum Hinzufügen einer Schicht */}
            {isAddShiftModalOpen && (
                <AddShiftModal
                    onClose={() => setIsAddShiftModalOpen(false)}
                    onSave={handleAddShift}
                    departments={departments}
                    shiftPlans={shiftPlans} // Übergib alle ShiftPläne
                    weekStartDate={startOfCurrentWeek}
                />
            )}
        </div>
    );
};

export default CalendarWeekView;
