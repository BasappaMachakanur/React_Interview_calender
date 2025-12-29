import { Box, Typography } from "@mui/material";
import Calendar from "./components/Calendar/Calendar";
import NavBar from "./components/Navbar/AppBar";

function App() {
  return (
    <>

      <NavBar />

      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            width: "100vw",
            mb: 3
          }}
        >
          {[new Date(), new Date(2020, 2, 23), new Date(2022, 9, 3)].map(
            (date, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center"
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{ mb: 1, fontWeight: 600 }}
                >
                  {date.toLocaleDateString()}
                </Typography>

                <Calendar date={date} />
              </Box>
            )
          )}
        </Box>


        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, textAlign: "center" }}
        >
          Note: For dynamic date selection, this calendar component can be
          integrated with date picker libraries such as MUI Date Pickers or
          react-datepicker.
        </Typography>
      </Box>
    </>
  );
}

export default App;
