/**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
import React from 'react';
import {Menubar} from "primereact/menubar";
import {AbsenceRoute, DepartmentRoute, HomePageRoute, ManageUsersRoute} from "../routes";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import {UserxRole} from "../DTO/Userx";
import colors from '../theme/Colors';

/**
 * Navbar component.
 * TODO: Improve this component to make adding new menu items easier.
 */
const NavbarComponent: React.FC = () => {
    const { currentUser } = useUser();

    const items = [{
        label: 'Staff Management System', icon: '', url: HomePageRoute.url
    }, {
        label: '', icon: 'pi pi-star',
        items: [
            {label: 'Manage Users', icon: 'pi pi-star', url: ManageUsersRoute.url},
            {label: 'Absence', icon: 'pi pi-star', url: AbsenceRoute.url},
            {label: 'Departments', icon: 'pi pi-start', url: DepartmentRoute.url}
        ]
    }, {
        label: "Logout", icon: "pi pi-sign-out", url: "/logout"
    }];

    const getItems = () => {
        if (currentUser?.roles.includes(UserxRole.ADMIN)) {
            return items;
        } else {
            return items.filter(item => item.label !== "Admin Submenu");
        }
    }

    return (
        <div className="card">
            <Menubar style={{backgroundColor:`${colors.lightBackground}`}} model={getItems()} />
        </div>
    );
}

export default NavbarComponent;
