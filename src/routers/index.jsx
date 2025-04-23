import Root from "@/pages/Root";
import Child from "@/pages/Child";
import { createBrowserRouter } from "react-router-dom";
const routers = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        path: "child",
        element: <Child />,
      },
    ],
  },
]);

export default routers;
