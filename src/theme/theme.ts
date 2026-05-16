import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2e7d32", // eco green
    },
    secondary: {
      main: "#0288d1",
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
