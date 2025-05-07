import { configureStore } from "@reduxjs/toolkit";
import messageStore from "./modules/messageStore";
import userSettingReducer from "./modules/userSettingStore";

const store = configureStore({
  reducer: {
    userSetting: userSettingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

store.message = messageStore.message;
store.notification = messageStore.notification;
store.modal = messageStore.modal;

export default store;
