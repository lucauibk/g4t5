import React from "react";
import { motion } from "framer-motion";
import { Users, Briefcase, Building, Grid, CalendarClock, ClipboardList, LogOut } from "lucide-react"; // Icons from Lucide-react
import {
    ManageUsersRoute,
    AbsenceRoute,
    DepartmentRoute,
    DashboardRoute,
    CreatShiftplanRoute,
    ManagerCalenderRoute,
    LogoutsRoute,
} from "../routes";
import { useUser } from "../Contexts/AuthenticatedUserContext";

const Homepage: React.FC = () => {
    const { currentUser } = useUser();
    const buttons = [
        { label: "Manage Users", icon: <Users size={32} />, link: ManageUsersRoute.url },
        { label: "Absence", icon: <Briefcase size={32} />, link: AbsenceRoute.url },
        { label: "Department", icon: <Building size={32} />, link: DepartmentRoute.url },
        { label: "Dashboard", icon: <Grid size={32} />, link: DashboardRoute.url },
        { label: "Shiftplan", icon: <ClipboardList size={32} />, link: CreatShiftplanRoute.url },
        { label: "ManagerCal", icon: <CalendarClock size={32} />, link: ManagerCalenderRoute.url },
    ];

    return (
        <div className="min-h-screen bg-[#0B090A] flex flex-col items-center justify-center space-y-6 relative">
            <h1 className="text-4xl font-bold text-[#F5F3F4] mb-8">Willkommen {currentUser?.firstName}!</h1>

            {/* Logout button placed absolutely at the top right */}
            <motion.a
                href={LogoutsRoute.url}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-4 right-4 w-16 h-16 bg-[#660708] rounded-full shadow-md flex items-center justify-center hover:bg-[#BA181B] transition-colors duration-300"
            >
                <div className="text-[#F5F3F4]">
                    <LogOut size={32} />
                </div>
            </motion.a>

            {/* Grid of other buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {buttons.map((button, index) => (
                    <motion.a
                        key={index}
                        href={button.link}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="group w-40 h-40 bg-[#660708] rounded-2xl shadow-md flex flex-col items-center justify-center space-y-2 p-4 hover:bg-[#BA181B] transition-colors duration-300"
                    >
                        <div className="text-[#F5F3F4]">{button.icon}</div>
                        <span className="text-lg font-semibold text-[#F5F3F4] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {button.label}
                        </span>
                    </motion.a>
                ))}
            </div>
        </div>
    );
};

export default Homepage;
