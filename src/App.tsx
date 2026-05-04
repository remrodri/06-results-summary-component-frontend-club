import AppRouter from "./router/AppRouter";
import { RouterProvider } from "react-router-dom";
import AppTheme from "./theme/AppTheme";
import { ThemeProvider } from "@mui/material";

function App() {
  return (
    <ThemeProvider theme={AppTheme}>
      <RouterProvider router={AppRouter} />
    </ThemeProvider>
  );
}

export default App;
