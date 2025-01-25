import React, { useEffect, useState } from "react";
import {
    format,
    addWeeks,
    subWeeks,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
} from "date-fns";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import {
    FaCheckCircle,
    FaRegCircle,
    FaTimes,
    FaTimesCircle,
} from "react-icons/fa";
import NavbarComponent from "../components/NavbarComponent";
import DepartmentCRUD from "../utilities/DepartmentCRUD";
import ShitplanCRUD from "../utilities/ShitplanCRUD";
import axios from "axios";
import CalendarSidebar from "../components/CalenderSidebar";
import CalendarWeek from "../components/CalenderWeek";
import Modal from "../components/Modal";
import "../styles/customCalender.css";
import AddShiftModal from "../components/AddShiftModal";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { RiDraftLine } from "react-icons/ri";
import { MdPublic } from "react-icons/md";
import ValidationModal from "../components/ValidationModal";
import {useNotification} from "../Contexts/NotificationContext";

const CalendarWeekView: React.FC = () => {
    const managerId = 2; // Beispiel-Manager-ID
    const [departments, setDepartments] = useState<any[]>([]);
    const [selectedDepartments, setSelectedDepartments] = useState<number[]>([]);
    const [shifts, setShifts] = useState<any[]>([]);
    const [currentWeek, setCurrentWeek] = useState(new Date());
    const [selectedShift, setSelectedShift] = useState<any>(null);
    const { currentUser } = useUser();
    const [isAddShiftModalOpen, setIsAddShiftModalOpen] = useState(false);
    const [shiftPlans, setShiftPlans] = useState<any[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string>("PUBLISHED");
    const [filteredShiftPlans, setFilteredShiftPlans] = useState<any[]>([]);
    const [isAddValidationModalOpen, setIsAddValidationModalOpen] = useState(false);
    const { showNotification } = useNotification();

    // Calculate start/end of the current week
    const startOfCurrentWeek = startOfWeek(currentWeek, { weekStartsOn: 1 });
    const endOfCurrentWeek = endOfWeek(currentWeek, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({
        start: startOfCurrentWeek,
        end: endOfCurrentWeek,
    });

    /**
     * Filter shifts based on the selected status
     */
    useEffect(() => {
        const filterShiftPlansByStatus = () => {
            const flattenedShiftPlans = shiftPlans.flat(); // Flatten the array
            const filteredPlans = flattenedShiftPlans.filter(
                (plan: any) =>
                    Array.isArray(plan.status) && plan.status.includes(selectedStatus)
            );

            const filteredShifts = filteredPlans.flatMap((plan: any) => plan.shifts || []);
            setShifts(filteredShifts);
        };

        filterShiftPlansByStatus();
    }, [selectedStatus, shiftPlans]);

    /**
     * Validate ShiftPlan
     */
    const handleValidateShiftPlan = async (shiftPlanId: number) => {
        try {
            const response = await axios.get(`/api/shiftPlans/${shiftPlanId}/validate`, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if(response.data === "false"){
                showNotification("Validation has Failed", "error");
            }else{
                showNotification("Validation success!", "error");
            }

            setIsAddValidationModalOpen(false);

        } catch (error) {
            showNotification("Validation has Failed", "error");
        }
    };

    /**
     * Fetch departments for the manager
     */
    useEffect(() => {
        const loadDepartments = async () => {
            if (!currentUser?.id) {
                showNotification("UserId is undefined", "error");
                return;
            }

            const data = await DepartmentCRUD.fetchDepartmentsForManager(currentUser?.id);
            setDepartments(data);
            setSelectedDepartments(data.map((dep: any) => dep.id)); // Initially select all departments
        };
        loadDepartments();
    }, [currentUser]);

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
            setShiftPlans(departmentShiftPlans);

            const shiftsForWeek = departmentShiftPlans.flatMap((shiftPlans: any) =>
                shiftPlans
                    .filter((plan: any) => {
                        const planDate = new Date(plan.weekStartDate);
                        return planDate >= startOfCurrentWeek && planDate <= endOfCurrentWeek;
                    })
                    .flatMap((plan: any) => plan.shifts)
            );

            // Füge Farben hinzu, basierend auf der Department-Farbe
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
    }, [selectedDepartments, currentWeek, departments, selectedStatus]);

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
            prev.includes(departmentId)
                ? prev.filter((id) => id !== departmentId)
                : [...prev, departmentId]
        );
    };

    const handleShiftClick = (shift: any) => {
        setSelectedShift(shift);
    };

    const handleAddShift = async (newShift: any) => {
        try {
            const response = await axios.post(
                `/api/shiftPlans/${newShift.shiftPlanId}/addShift`,
                newShift,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
            setShifts((prevShifts) => [...prevShifts, response.data]);
            setIsAddShiftModalOpen(false);
        } catch (error) {
            showNotification("Failed to add shift", "error");
        }
    };

    const handleRemoveUser = async (
        userId: number,
        shiftId: number,
        date: string
    ) => {
        try {
            // 1. Remove user from shift
            await axios.delete(`/api/shift/remove/${userId}/from/${shiftId}`);

            // 2. Update local state
            setShifts((prevShifts) =>
                prevShifts.map((shift) =>
                    shift.id === shiftId
                        ? {
                            ...shift,
                            users: shift.users.filter((user: any) => user.id !== userId),
                        }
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
                    ? {
                        ...prevShift,
                        users: prevShift.users.filter((user: any) => user.id !== userId),
                    }
                    : prevShift
            );
        } catch (error) {

            showNotification("Failed to remove user ${userId} from shift ${shiftId}", "error");
        }
    };

    const handleRemoveShift = async (shiftPlanId: number, shiftId: number) => {
        try {
            await axios.delete(`/api/shiftPlans/${shiftPlanId}/remove/${shiftId}`);
            setShifts((prevShifts) => prevShifts.filter((shift) => shift.id !== shiftId));
            setSelectedShift(null);
        } catch (error) {

            showNotification("Failed to remove shift ${shiftId} from shift plan ${shiftPlanId}", "error");

        }
    };

    const handleStatusChange = (newStatus: string) => {

        setSelectedStatus(newStatus);
    };

    return (
        <div className="bg-customBlack-light min-h-screen">
            <NavbarComponent />

            {/* Haupt-Wrapper: Padding & Farbe */}
            <div className="text-customWhite-light p-20 pb-40">

                {/*
          Grid-Layout:
          - Spalte 1 (links) = 1/3
          - Spalte 2 (rechts) = 2/3
        */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-4 w-full">
                    {/* --- LEFT COLUMN (1/3) --- */}
                    <div className="flex flex-col w-5/6 space-y-10">

                        {/* --- SIDEBAR --- */}
                        <CalendarSidebar
                            currentWeek={currentWeek}
                            handleCalendarChange={handleCalendarChange}
                            departments={departments}
                            selectedDepartments={selectedDepartments}
                            toggleDepartment={toggleDepartment}
                        />

                        {/* --- Shift & Validieren Buttons --- */}
                        <div className="flex justify-center shadow-custom-white p-10 mr-10 rounded-lg">
                            <div className="group mr-2">
                                <button
                                    onClick={() => setIsAddShiftModalOpen(true)}
                                    className="btn-fancy"
                                >
                                    <span className="btn-fancy-content">Add Shift</span>
                                </button>
                            </div>
                            <div className="group ml-2">
                                <button
                                    onClick={() => setIsAddValidationModalOpen(true)}
                                    className="btn-fancy"
                                >
                                    <span className="btn-fancy-content">Validate Plan</span>
                                </button>
                            </div>
                         </div>

                        {/* --- Status Icons --- */}
                        <div className=" flex justify-center items-center space-x-8 shadow-custom-white p-10 mr-10 rounded-lg">
                            {/* Published */}
                            <button
                                className={`text-5xl ${
                                    selectedStatus === "PUBLISHED"
                                        ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                                        : "text-red-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
                                }`}
                                onClick={() => handleStatusChange("PUBLISHED")}
                                title="PUBLISHED"
                            >
                                <MdPublic />
                            </button>

                            {/* In Draft */}
                            <button
                                className={`text-5xl ${
                                    selectedStatus === "IN_DRAFT"
                                        ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                                        : "text-red-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
                                }`}
                                onClick={() => handleStatusChange("IN_DRAFT")}
                                title="IN_DRAFT"
                            >
                                <RiDraftLine />
                            </button>

                            {/* Deactivated */}
                            <button
                                className={`text-5xl cursor-pointer transition duration-300 ${
                                    selectedStatus === "DEACTIVATED"
                                        ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                                        : "text-red-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
                                }`}
                                onClick={() => handleStatusChange("DEACTIVATED")}
                                title="DEACTIVATED"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN (2/3) --- */}
                    <div className="flex flex-col">
                        {/* Navigation für Wochenwechsel */}
                        <div className="flex justify-center items-center mb-10">
                            <div className="group mr-10">
                                <button onClick={handlePrevWeek} className="btn-fancy">
                                    <span className="btn-fancy-content"> prev </span>
                                </button>
                            </div>
                            <h2 className="text-xl font-bold">
                                {format(startOfCurrentWeek, "dd.MM.yyyy")} -{" "}
                                {format(endOfCurrentWeek, "dd.MM.yyyy")}
                            </h2>
                            <div className="group ml-10">
                                <button onClick={handleNextWeek} className="btn-fancy">
                                    <span className="btn-fancy-content"> next </span>
                                </button>
                            </div>
                        </div>

                        {/* Kalender-Übersicht */}
                        <CalendarWeek
                            weekDays={weekDays}
                            shifts={shifts}
                            onShiftClick={handleShiftClick}
                        />
                    </div>
                </div>
            </div>

            {/* --- MODAL (Shift-Details) --- */}
            <Modal
                shift={selectedShift}
                onClose={() => setSelectedShift(null)}
                onRemoveUser={handleRemoveUser}
                onRemoveShift={handleRemoveShift}
            />

            {/* --- MODAL: Add Shift --- */}
            {isAddShiftModalOpen && (
                <AddShiftModal
                    onClose={() => setIsAddShiftModalOpen(false)}
                    onSave={handleAddShift}
                    departments={departments}
                    shiftPlans={shiftPlans}
                    weekStartDate={startOfCurrentWeek}
                    selectedStatus={selectedStatus}
                />
            )}

            {/* --- MODAL: Validieren --- */}
            {isAddValidationModalOpen && (
                <ValidationModal
                    onClose={() => setIsAddValidationModalOpen(false)}
                    onSave={handleValidateShiftPlan}
                    departments={departments}
                    shiftPlans={shiftPlans}
                    weekStartDate={startOfCurrentWeek}
                    selectedStatus={selectedStatus}
                />
            )}
        </div>
    );
};

export default CalendarWeekView;
