/**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
import React from 'react';
import {Menubar} from "primereact/menubar";
import {
    AbsenceRoute,
    DashboardRoute,
    HomePageRoute,
    ManageUsersRoute,
    DepartmentRoute,
    CreatShiftplanRoute,
    ManagerCalenderRoute,
    ShiftPlanRoute
} from "../routes";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import {UserxRole} from "../DTO/Userx";
import ManagerCalender from "../views/ManagerCalender";
//import { colors  from '../theme/Colors";


/**
 * Navbar component.
 * TODO: Improve this component to make adding new menu items easier.
 */
const NavbarComponent: React.FC = () => {
    const { currentUser } = useUser();

    const items = [{
        label: 'Staff Management System', icon: '', url: HomePageRoute.url
    },
        {label: 'My Shifts', icon:'', url: ShiftPlanRoute.url},
        {
        label: '', icon: 'pi pi-star',
        items: [
            {label: 'Manage Users', icon: 'pi pi-star', url: ManageUsersRoute.url},
            {label: 'Absence', icon: 'pi pi-star', url: AbsenceRoute.url},
            {label: 'Department', icon: 'pi pi-star', url: DepartmentRoute.url},
            {label: 'Dashboard', icon: 'pi pi-star', url: DashboardRoute.url},
            {label: 'Shiftplan', icon: 'pi pi-star', url: CreatShiftplanRoute.url},
            {label: 'ManagerCal', icon: 'pi pi-star', url: ManagerCalenderRoute.url}
        ]
    }, {
        label: "Logout", icon: "pi pi-sign-out", url: "/logout"
    }];

    const getItems = () => {
        const filteredItems = items.map((item) => {
            if (item.items) {
                // Wenn das Menü Unterelemente hat, filtern wir dort weiter
                return {
                    ...item,
                    items: item.items.filter((subItem) => {
                        if (subItem.label === 'Dashboard' || subItem.label === 'Manage Users' || subItem.label === 'Department' || subItem.label === 'Shiftplan') {
                            // Zeige "Dashboard" nur für Admins an
                            return currentUser?.roles.includes(UserxRole.MANAGER);
                        }
                        return true;
                    }),
                };
            }
            return item;
        });

        return filteredItems;
    };

    return (
        <div className="card">
            <Menubar className=""  style={{backgroundColor:`#0B090A` }} model={getItems()} />
        </div>
    );
}

export default NavbarComponent;
