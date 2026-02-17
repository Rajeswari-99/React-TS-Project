import React, { Suspense, useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "./Routes.tsx";
import { Box, CircularProgress } from "@mui/material";

const LoadingSpinner = React.memo(() => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh",
      color: "#000000",
    }}
  >
    <CircularProgress sx={{ color: "#000000" }} />
  </Box>
));

export default function App(): React.ReactElement {
  const router = useMemo(() => createBrowserRouter(routes), []);

  const fallback = useMemo(() => <LoadingSpinner />, []);

  // if (true) {
  //   return <LoadingSpinner />;
  // }

  return (
    <Suspense fallback={fallback}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
