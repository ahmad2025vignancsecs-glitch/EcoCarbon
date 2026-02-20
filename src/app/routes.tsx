import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layouts/MainLayout";
import { Dashboard } from "./pages/Dashboard";
import { Map } from "./pages/Map";
import { VehicleCapture } from "./pages/VehicleCapture";
import { Workflow } from "./pages/Workflow";
import { About } from "./pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "map", Component: Map },
      { path: "capture", Component: VehicleCapture },
      { path: "workflow", Component: Workflow },
      { path: "about", Component: About },
    ],
  },
]);
