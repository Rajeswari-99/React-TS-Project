import { lazy } from "react";

const MainLayout = lazy(() => import("./layout/MainLayout"));
const Home = lazy(() => import("./views/Home/Home"));

const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
];

export default routes;
