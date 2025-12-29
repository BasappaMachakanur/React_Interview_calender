import { Box, Grid, Paper, Typography } from "@mui/material";
import type { CalendarProps } from "./Calendar.types";
import { WEEK_DAYS, getCalendarGrid, getMonthYearLabel } from "./calendar.utils";

const Calendar = ({ date }: CalendarProps) => {
    const grid = getCalendarGrid(date);
    const selectedDay = date.getDate();

    return (
        <Paper elevation={3} sx={{ width: 320, p: 2 }}>
            <Typography variant="h6" align="center" gutterBottom>
                {getMonthYearLabel(date)}
            </Typography>

            <Grid container>
                {WEEK_DAYS.map(day => (
                    <Grid item xs={12 / 7} key={day}>
                        <Typography align="center" fontWeight={600}>
                            {day}
                        </Typography>
                    </Grid>
                ))}
            </Grid>

            <Grid container mt={1}>
                {grid.map((d, i) => (
                    <Grid item xs={12 / 7} key={i}>
                        <Box
                            sx={{
                                height: 36,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor:
                                    d && d.getDate() === selectedDay
                                        ? "primary.main"
                                        : "transparent",
                                color:
                                    d && d.getDate() === selectedDay
                                        ? "primary.contrastText"
                                        : "text.primary",
                                borderRadius: "50%"
                            }}
                        >
                            {d?.getDate()}
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Paper>
    );
};

export default Calendar;
