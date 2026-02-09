import { Outlet } from "react-router";
import { Box } from "@mui/material";

function MainLayout() {
  return (
    <Box component="main">
      <Outlet />
    </Box>
  );
}

export default MainLayout;
