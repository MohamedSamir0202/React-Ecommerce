import { createBrowserRouter } from "react-router-dom";

import { MainLayout } from "../components/layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Signup from "../pages/Signup";

export const router = createBrowserRouter([
  {
    Component: MainLayout,
    path: "/",

    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "contact",
        Component: Contact,
        },
      {
        path: "signup",
        Component: Signup,
      },
    ],
  },
]);