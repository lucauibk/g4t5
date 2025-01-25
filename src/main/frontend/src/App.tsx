/**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
import './styles/App.css';
//import "primereact/resources/themes/lara-light-cyan/theme.css";
import React, {Suspense} from "react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {
    AbsenceRoute,
    DashboardRoute, DepartmentRoute,
    HomePageRoute,
    LoginsRoute,
    LogoutsRoute,
    ManageUsersRoute,
    CreatShiftplanRoute, ManagerCalenderRoute, ShiftPlanRoute
} from "./routes";
import PrivateRoute from './components/PrivateRoute';
import {UserProvider} from "./Contexts/AuthenticatedUserContext";
import {UserxRole} from "./DTO/Userx";
import {NotificationProvider} from "./Contexts/NotificationContext";
import NotificationContainer from "./components/NotificationContainer";

const App: React.FC = () => {
    return (
        // Wrap the application in the UserProvider, which allows to access the authenticated user
        <UserProvider>
            <Suspense fallback={<div>Loading...</div>}>
                <BrowserRouter>
                    <NotificationProvider>
                        <NotificationContainer />
                    <Routes>
                        <Route path={LoginsRoute.url} Component={LoginsRoute.component}/>
                        <Route path={HomePageRoute.url} Component={HomePageRoute.component}/>
                        <Route path={ShiftPlanRoute.url} Component={ShiftPlanRoute.component}/>
                        {/* Protected Routes (authentication required) */}
                        <Route element={<PrivateRoute requiredRoles={[UserxRole.ADMIN]}/>}>
                            <Route path={HomePageRoute.url} Component={HomePageRoute.component}/>
                            <Route path={ManageUsersRoute.url} Component={ManageUsersRoute.component}/>
                        </Route>
                        <Route element={<PrivateRoute/>}>
                            <Route path={HomePageRoute.url} Component={HomePageRoute.component}/>
                            <Route path={AbsenceRoute.url} Component={AbsenceRoute.component}/>
                            <Route path={DashboardRoute.url} Component={DashboardRoute.component}/>
                            <Route path={DepartmentRoute.url} Component={DepartmentRoute.component}/>
                            <Route path={CreatShiftplanRoute.url} Component={CreatShiftplanRoute.component}/>
                            <Route path={ManagerCalenderRoute.url} Component={ManagerCalenderRoute.component}/>
                            <Route path={ManageUsersRoute.url} Component={ManageUsersRoute.component}/>

                        </Route>
                        {/* end of protected routes */}
                        <Route path={LogoutsRoute.url} Component={LogoutsRoute.component}/>
                    </Routes>
                    </NotificationProvider>
                </BrowserRouter>
            </Suspense>
        </UserProvider>
    );
}

export default App;
