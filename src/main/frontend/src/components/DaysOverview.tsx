import React from 'react';
import DashGraph from "./DashGraph";


const DaysOverview: React.FC = () => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-4 gap-y-4 h-[40%] bg-blue p-4">
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>
            <div className=" hide-scrollbar pt-10  rounded-lg shadow-2xl bg-white p-6 "><DashGraph/></div>

        </div>
    );
};

export default DaysOverview;
