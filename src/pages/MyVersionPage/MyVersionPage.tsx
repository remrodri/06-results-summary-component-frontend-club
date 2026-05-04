import MyVersionComponent from "../../components/MyVersionComponent/MyVersionComponent";
import { Box } from "@mui/material";

const MyVersionPage = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        bgcolor: "#a7a8be",
      }}
    >
      <MyVersionComponent />
    </Box>
  );
};

export default MyVersionPage;
