import React from 'react';

import '../styles/Homepage.css';
import NavbarComponent from "../components/NavbarComponent";
import Remember from "../components/Remember";
import NewestAvailabilityList from "../components/NewestAvailabilityList";
import AvailabilityGraph from "../components/AvailabilityGraph";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import {getUpdatedDummyDepartments} from "../dummy/dummyDepartment";
import EmployeeStatusCards from "../components/EmployeeStatusCards"; // CSS for styling

const Homepage: React.FC = () => {
    const handleShowFooter = (show: boolean) => {
        // Logic to show or hide footer
    };
    const {currentUser} = useUser();
    const departments = getUpdatedDummyDepartments();

    return (
        <div>
            {/* Navigation Bar */}
            <NavbarComponent />

            {/* Main App Container */}
            <div className="App">
                <div className="homepage-container">
                    {/* Top Pane */}
                    <div className="top-pane">
                        <Remember
                            onMount={() => handleShowFooter(true)}
                            onUnmount={() => handleShowFooter(false)}
                            currentUser={currentUser}
                            departments={departments}

                        />
                        <EmployeeStatusCards/>
                    </div>

                    {/* Content Pane */}



                </div>
            </div>
        </div>
    );
};

export default Homepage;
