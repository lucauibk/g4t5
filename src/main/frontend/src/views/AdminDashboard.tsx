import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import Remember from "../components/Remember";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { getUpdatedDummyDepartments } from "../dummy/dummyDepartment";
import DaysOverview from "../components/DaysOverview";

const AdminDashboard: React.FC = () => {
    const handleShowFooter = (show: boolean) => {};
    const { currentUser } = useUser();
    const departments = getUpdatedDummyDepartments();

    return (
        <div>
            <NavbarComponent />

            <div className="h-screen bg-customWhite-middle">
                <div className="h-[40%] ">
                    <Remember
                        onMount={() => handleShowFooter(true)}
                        onUnmount={() => handleShowFooter(false)}
                        currentUser={currentUser}
                        departments={departments}
                    />
                </div>
                <div className="h-screen bg-customWhite-middle">
                    <DaysOverview />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
