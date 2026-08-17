import { createBrowserRouter } from "react-router-dom";

import { MainLayout } from "../components/layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Signup from "../pages/Signup";
import Login from "../pages/login";
import Error404 from "../pages/Error404";
import Cart from "../pages/Cart";
import CheckOut from "../pages/CheckOut";
import Account from "../pages/Account";
import ProductDetails from "../pages/ProductDetails";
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
      {
        path: "login",
        Component: Login,
      },
      {
        path: "*",
        Component: Error404,
      },
      {
        path: "cart",
        Component: Cart,
      },
      {
        path: "checkout",
        Component: CheckOut,
      },
      {
        path: "account",
        Component: Account,
      },
      {
        path: "product/:id",
        Component: ProductDetails,
      },

    ],
  },
]);