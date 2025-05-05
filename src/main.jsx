import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import Root from "@/pages/Root";
import routers from "@/routers";
import store from "./store";
import { Provider } from "react-redux";
import MessageStore from "./store/modules/messageStore";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={routers}>
      {/* <Provider store={store}> */}
      {/* <MessageStore /> */}
      <Root />
      {/* </Provider> */}
    </RouterProvider>
  </StrictMode>
);
