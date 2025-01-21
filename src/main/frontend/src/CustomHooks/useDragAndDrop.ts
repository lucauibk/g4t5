import { useCallback } from "react";

import { Userx } from "../DTO/Userx";
import {assignUserToShift} from "../utilities/ShiftCrud";
import {markUserOccupied} from "../utilities/UserCrud";

export const useDragAndDrop = (reloadShifts: () => void, onDropSuccess?: () => void ) => {
    const handleDrop = useCallback(
        async (event: React.DragEvent<HTMLDivElement>, shiftId: number | undefined, date: string) => {
            event.preventDefault();

            if (!shiftId) {
                console.error("Shift ID ist undefined.");
                return;
            }

            const userData = event.dataTransfer.getData("application/json");
            const user: Userx = JSON.parse(userData);

            if (!user.id) {
                console.error("User ID ist undefined.");
                return;
            }

            try {
                await assignUserToShift(shiftId, user.id);
                await markUserOccupied(user.id, new Date(date).toISOString().split("T")[0]);
                reloadShifts();

                // Externen Callback aufrufen, falls definiert
                if (onDropSuccess) {
                    onDropSuccess();
                }

                alert(`User ${user.fullName} successfully assigned to Shift ID ${shiftId}`);
            } catch (error) {
                console.error("Error assigning user to shift:", error);
                alert(`Failed to assign ${user.fullName} to Shift ID ${shiftId}`);
            }
        },
        [reloadShifts, onDropSuccess]
    );


    const allowDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    return { handleDrop, allowDrop };
};
