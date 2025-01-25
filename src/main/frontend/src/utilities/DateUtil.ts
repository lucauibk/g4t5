export const generateWeekDates = (start: Date): string[] => {
    const dates: string[] = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        dates.push(date.toISOString().split("T")[0]); // Format: YYYY-MM-DD
    }
    return dates;
};
