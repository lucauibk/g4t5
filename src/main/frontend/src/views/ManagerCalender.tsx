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

const CalendarWeekView: React.FC = () => {
    const managerId = 2; // Beispiel-Manager-ID
    const [departments, setDepartments] = useState<any[]>([]);
    const [selectedDepartments, setSelectedDepartments] = useState<number[]>([]);
    const [shifts, setShifts] = useState<any[]>([]);
    const [currentWeek, setCurrentWeek] = useState(new Date());
    const [selectedShift, setSelectedShift] = useState<any>(null);
    const { currentUser } = useUser();
    // Calculate start/end of the current week
    const startOfCurrentWeek = startOfWeek(currentWeek, { weekStartsOn: 1 });
    const endOfCurrentWeek = endOfWeek(currentWeek, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({
        start: startOfCurrentWeek,
        end: endOfCurrentWeek,
    });
    const [isAddShiftModalOpen, setIsAddShiftModalOpen] = useState(false);
    const [shiftPlans, setShiftPlans] = useState<any[]>([]); // Speichert alle ShiftPläne
    const [selectedStatus, setSelectedStatus] = useState<string>("PUBLISHED");
    const [filteredShiftPlans, setFilteredShiftPlans] = useState<any[]>([]);
    const [isActive, setIsActive] = useState(false);
    const [isAddValidationModalOpen, setIsAddValidationModalOpen] =
        useState(false);

    const handleStatusChange = (newStatus: string) => {
        console.log(newStatus);
        setSelectedStatus(newStatus);
    };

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

            const filteredShifts = filteredPlans.flatMap(
                (plan: any) => plan.shifts || []
            );
            setShifts(filteredShifts);
        };

        filterShiftPlansByStatus();
    }, [selectedStatus, shiftPlans]);

    const handleValidateShiftPlan = async (shiftPlanId: number) => {
        try {
            const response = await axios.get(`/api/shiftPlans/${shiftPlanId}/validate`, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            console.log("Validation successful:", response.data);
            setIsAddValidationModalOpen(false)
            alert("ShiftPlan erfolgreich validiert!");
        } catch (error) {
            console.error("Fehler bei der Validierung des ShiftPlans:", error);
            alert("Fehler bei der Validierung des ShiftPlans.");
        }
    };

    /**
     * Fetch all departments for the manager
     */
    useEffect(() => {
        const loadDepartments = async () => {
            if (!currentUser?.id) {
                console.error("User ID is undefined");
                return; // Prevent further execution if `currentUser?.id` is undefined
            }

            const data = await DepartmentCRUD.fetchDepartmentsForManager(
                currentUser?.id
            );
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
                const department = departments.find(
                    (dep) => dep.id === shift.departmentId
                );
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
            console.log("HE: ", newShift);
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
            console.error("Failed to add shift:", error);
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

            // 2. Update local state to reflect removal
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
            console.error(
                `Failed to remove user ${userId} from shift ${shiftId}:`,
                error
            );
        }
    };

    const handleRemoveShift = async (shiftPlanId: number, shiftId: number) => {
        try {
            // 1. Remove the entire shift
            await axios.delete(`/api/shiftPlans/${shiftPlanId}/remove/${shiftId}`);

            // 2. Update local state
            setShifts((prevShifts) =>
                prevShifts.filter((shift) => shift.id !== shiftId)
            );

            // 3. Close the modal
            setSelectedShift(null);
        } catch (error) {
            console.error(
                `Failed to remove shift ${shiftId} from shift plan ${shiftPlanId}:`,
                error
            );
        }
    };

    return (
        <div className="bg-customBlack-light min-h-screen">
            <NavbarComponent />

            <div className="text-customWhite-light p-20 pb-40 ">
                {/* --- SIDEBAR --- */}
                <div className="flex justify-center   w-full pb-40 ">
                    <CalendarSidebar
                        currentWeek={currentWeek}
                        handleCalendarChange={handleCalendarChange}
                        departments={departments}
                        selectedDepartments={selectedDepartments}
                        toggleDepartment={toggleDepartment}
                    />
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex-col-1 rounded-lg overflow-hidden justify-center shadow-custom-white p-20 mr-10">
                            <div className="group">
                                <button
                                    onClick={() => setIsAddShiftModalOpen(true)}
                                    className="btn-fancy mb-20"
                                >
                                    <span className="btn-fancy-content">Add Shift</span>
                                </button>
                            </div>
                            <div className="group">
                                <div>
                                    <button
                                        onClick={() => setIsAddValidationModalOpen(true)}
                                        className="btn-fancy"
                                    >
                                        <span className="btn-fancy-content">Validieren</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center items-center  mt-4 space-x-10 rounded-lg overflow-hidden justify-center shadow-custom-white p-20 mr-10">
                            {/* Published */}
                            <button
                                className={`text-5xl bg-transparent ${
                                    selectedStatus === "PUBLISHED"
                                        ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                                        : "text-red-400   drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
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
                                        : "text-red-400   drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
                                }`}
                                onClick={() => handleStatusChange("IN_DRAFT")}
                                title="IN_DRAFT"
                            >
                                <RiDraftLine />
                            </button>

                            {/* Deactivated */}
                            <button
                                className={`text-5xl cursor-pointer transition duration-300  ${
                                    selectedStatus === "DEACTIVATED"
                                        ? "text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                                        : "text-red-400   drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]"
                                }`}
                                onClick={() => handleStatusChange("DEACTIVATED")}
                                title="DEACTIVATED"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- MAIN CALENDAR CONTENT --- */}
                <div className="flex-1 pl-20">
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
                    selectedStatus={selectedStatus}
                />
            )}
            {/* Modal zum Hinzufügen einer Schicht */}
            {isAddValidationModalOpen && (
                <ValidationModal
                    onClose={() => setIsAddValidationModalOpen(false)}
                    onSave={handleValidateShiftPlan}
                    departments={departments}
                    shiftPlans={shiftPlans} // Übergib alle ShiftPläne
                    weekStartDate={startOfCurrentWeek}
                    selectedStatus={selectedStatus}
                />
            )}
        </div>
    );
};

export default CalendarWeekView;
