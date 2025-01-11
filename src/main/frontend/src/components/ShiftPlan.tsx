import React from "react";
import CalendarComponent from "./CalendarComponent";

const ShiftPlan: React.FC = () => {
    return (
        <div className="shift-plan" style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
            <CalendarComponent></CalendarComponent>
        </div>
    )
};

export default ShiftPlan;