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
        <div className="bg-customBlack-light">
            <NavbarComponent />

            <div className="">
                <div className=" ">
                    <Remember
                        onMount={() => handleShowFooter(true)}
                        onUnmount={() => handleShowFooter(false)}
                        currentUser={currentUser}
                        departments={departments}
                    />
                </div>
                <div className="">
                    <DaysOverview />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
