import React, { useMemo } from "react";
import { Menubar } from "primereact/menubar";
import {
    AbsenceRoute,
    DashboardRoute,
    HomePageRoute,
    ManageUsersRoute,
    DepartmentRoute,
    CreatShiftplanRoute,
    ManagerCalenderRoute,
    ShiftPlanRoute,
} from "../routes";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { UserxRole } from "../DTO/Userx";

const NavbarComponent: React.FC = () => {
    const { currentUser } = useUser();

    // Define all top-level items (except logout)
    const allLeftItems = [
        {
            label: "Staff Management System",
            icon: "pi pi-home",
            url: HomePageRoute.url,
            roles: [], // visible to all
        },
        {
            label: "My Shifts",
            icon: "pi pi-calender",
            url: ShiftPlanRoute.url,
            roles: [], // visible to all
        },
        {
            label: "Manage Users",
            icon: "pi pi-user",
            url: ManageUsersRoute.url,
            roles: [UserxRole.ADMIN], // only admin
        },
        {
            label: "Absence",
            icon: "pi pi-file-excel",
            url: AbsenceRoute.url,
            roles: [], // open to all
        },
        {
            label: "Department",
            icon: "pi pi-building",
            url: DepartmentRoute.url,
            roles: [UserxRole.ADMIN], // only admin
        },
        {
            label: "Dashboard",
            icon: "pi pi-star",
            url: DashboardRoute.url,
            roles: [UserxRole.MANAGER], // only manager
        },
        {
            label: "Shiftplan",
            icon: "pi pi-desktop",
            url: CreatShiftplanRoute.url,
            roles: [UserxRole.MANAGER], // only manager
        },
        {
            label: "M_Calender",
            icon: "pi pi-calendar-plus",
            url: ManagerCalenderRoute.url,
            roles: [UserxRole.MANAGER], // only manager
        },
    ];

    // The logout item on the right
    const logoutItem = {
        label: "Logout",
        icon: "pi pi-sign-out",
        url: "/logout",
        roles: [], // visible to all
    };

    // Filter items for left side
    const leftMenubarModel = useMemo(() => {
        return allLeftItems
            .filter((item) => {
                if (!currentUser) {
                    // If no user is logged in, show items that have an empty roles array only
                    return item.roles.length === 0;
                }
                if (item.roles.length === 0) return true; // open to all
                return item.roles.some((role) => currentUser.roles.includes(role));
            })
            .map((item) => ({
                label: item.label,
                icon: item.icon,
                command: () => {
                    window.location.href = item.url;
                },
            }));
    }, [currentUser]);

    // Filter for the logout item
    const showLogoutItem = useMemo(() => {
        if (!currentUser) {
            // If no user, no logout
            return false;
        }
        // If roles array is empty => visible to all
        return true;
    }, [currentUser]);

    // We define a small "end" element for the Menubar
    // that triggers the same "Logout" navigation
    const end = showLogoutItem ? (
        <button
            onClick={() => {
                window.location.href = logoutItem.url;
            }}
            className="
        p-menubar-end-item
        text-white
        px-3 py-2
        bg-transparent
        border-none
        hover:bg-gray-700
        transition-colors
        duration-300
        cursor-pointer
      "
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
            <i className={logoutItem.icon} />
            {logoutItem.label}
        </button>
    ) : (
        <></>
    );

    return (
        <div>
            <Menubar
                // Menubar's left items
                model={leftMenubarModel}
                // Logout button on the right
                end={end}
                className="
          bg-black
          text-white
          border-none
          menubar-dark-custom
        "
                style={{ backgroundColor: "#0B090A" }}
            />
        </div>
    );
};

export default NavbarComponent;
