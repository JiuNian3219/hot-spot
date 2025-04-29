import Root from "@/pages/Root";
import Child from "@/pages/Child";
import { createBrowserRouter } from "react-router-dom";
import Comprehensive from "@/pages/Comprehensive";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        path: "",
        element: <Comprehensive />,
      },
      {
        path: "Comprehensive",
        element: <Comprehensive />,
      },
      {
        path: "child",
        element: <Child />,
      },
    ],
  },
]);

export default routers;
