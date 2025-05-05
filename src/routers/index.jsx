import Root from "@/pages/Root";
import Child from "@/pages/Child";
import { createBrowserRouter } from "react-router-dom";
import Comprehensive from "@/pages/Comprehensive";
import comprehensiveLoader from "@/pages/Comprehensive/comprehensiveLA";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        path: "",
        element: <Comprehensive />,
        loader: comprehensiveLoader,
      },
      {
        path: "Comprehensive",
        element: <Comprehensive />,
        loader: comprehensiveLoader,
      },
      {
        path: "child",
        element: <Child />,
      },
    ],
  },
]);

export default routers;
