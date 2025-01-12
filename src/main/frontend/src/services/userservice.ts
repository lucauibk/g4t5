import { useState, useCallback } from 'react';
import axios from 'axios';
import {Userx} from "../DTO/Userx";


export const useUser = () => {
    const [userCache, setUserCache] = useState<Map<number, Userx>>(new Map());

    const fetchUser = useCallback(async (userId: number): Promise<Userx | null> => {
        if (userCache.has(userId)) {
            return userCache.get(userId) || null;
        }

        try {
            const response = await axios.get<Userx>(`/api/admin/${userId}`);
            const user = response.data;

            setUserCache((prevCache) => new Map(prevCache).set(userId, user));
            return user;
        } catch (error) {
            console.error(`Error fetching user with ID ${userId}:`, error);
            return null;
        }
    }, [userCache]);

    return { fetchUser, userCache };
};
