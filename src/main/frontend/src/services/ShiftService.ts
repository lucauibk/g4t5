import axios from "axios";

export const fetchCurrentUser = async () => {
    try {
        const { data } = await axios.get("api/users/me");
        return data;
    } catch (error) {
        console.error("Error fetching current user:", error);
        throw new Error("Failed to load user data.");
    }
};

export const fetchUserShifts = async (userId: number) => {
    try {
        const { data } = await axios.get(`api/shift/${userId}/shifts`);
        return data;
    } catch (error) {
        console.error("Error fetching user shifts:", error);
        throw new Error("Failed to load shifts.");
    }
};
