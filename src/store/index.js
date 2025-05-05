import { configureStore } from "@reduxjs/toolkit";
import messageStore from "./modules/messageStore";

const store = configureStore({
  reducer: {},
});

store.message = messageStore.message;
store.notification = messageStore.notification;
store.modal = messageStore.modal;

export default store;
