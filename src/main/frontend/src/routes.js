 /**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */

import HomePage from "./views/HomePage";
import ManageUsers from "./views/ManageUsers";
import Login from "./views/Login";
import Logout from "./views/Logout";
import Absence from "./views/Absence";
import AdminDashboard from "./views/AdminDashboard";
import CreateShiftplan from "./views/CreateShiftplan";

/**
 * Define the routes of the application.
 */

export const HomePageRoute = {
    url: '/',
    component: HomePage
}

export const ManageUsersRoute = {
    url: '/manage-users',
    component: ManageUsers
}
export const LoginsRoute = {
    url: '/login',
    component: Login
}
export const LogoutsRoute = {
    url: '/logout',
    component: Logout
}
export const AbsenceRoute = {
    url: '/absence',
    component: Absence
}
export const CreatShiftplanRoute={
    url:'createShiftplan',
    component: CreateShiftplan
}
export const DashboardRoute = {
    url: '/dashboard',
    component: AdminDashboard
}



