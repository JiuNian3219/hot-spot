import Root from "@/pages/Root";
import { createBrowserRouter } from "react-router-dom";
import Comprehensive from "@/pages/Comprehensive";
import Technology from "@/pages/Technology";
import Entertainment from "@/pages/Entertainment";
import { pageLoader } from "@/pages/Comment/CommentData";
import UserLogin from "@/pages/UserLogin";
import UserHome from "@/pages/UserHome";
import Subscribe from "@/pages/Subscribe";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        path: "",
        element: <Comprehensive />,
        loader: pageLoader("comprehensive"),
      },
      {
        path: "comprehensive",
        element: <Comprehensive />,
        loader: pageLoader("comprehensive"),
      },
      {
        path: "technology",
        element: <Technology />,
        loader: pageLoader("technology"),
      },
      {
        path: "entertainment",
        element: <Entertainment />,
        loader: pageLoader("entertainment"),
      },
      {
        path: "subscribe",
        element: <Subscribe />,
        loader: pageLoader("subscribe"),
      },
      {
        path: "user",
        children: [
          {
            index: true,
            element: <UserHome />,
          },
          {
            path: "home",
            element: <UserHome />,
          },
          {
            path: "login",
            element: <UserLogin />,
          },
        ]
      }
    ],
  },
]);

export default routers;
