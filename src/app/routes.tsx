import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { AddActivityPage } from "./pages/AddActivityPage";
import { MyActivitiesPage } from "./pages/MyActivitiesPage";
import { ActivityDetailsPage } from "./pages/ActivityDetailsPage";
import { ScoreEvaluationPage } from "./pages/ScoreEvaluationPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/dashboard",
    Component: Layout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "add-activity", Component: AddActivityPage },
      { path: "my-activities", Component: MyActivitiesPage },
      { path: "activity/:id", Component: ActivityDetailsPage },
      { path: "scores", Component: ScoreEvaluationPage },
      { path: "notifications", Component: NotificationsPage },
      { path: "reports", Component: ReportsPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
