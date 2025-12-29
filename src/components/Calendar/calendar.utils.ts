export const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const getMonthYearLabel = (date: Date): string =>
    date.toLocaleString("default", { month: "long", year: "numeric" });

export const getCalendarGrid = (date: Date): (Date | null)[] => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return [
        ...Array(firstDayIndex).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) =>
            new Date(year, month, i + 1)
        )
    ];
};
