import { createSlice } from "@reduxjs/toolkit";

const userSettingSlice = createSlice({
  name: "userSetting",
  initialState: {
    target: localStorage.getItem("target") || "_blank", // 初始化时读取 localStorage
    isImageEnabled: localStorage.getItem("isImageEnabled") || true,
  },
  reducers: {
    setTarget: (state, action) => {
      state.target = action.payload;
      try {
        localStorage.setItem("target", state.target); // 同步更新 localStorage
      } catch (e) {
        console.error("LocalStorage 写入失败", e);
      }
    },
    toggleImageMode: (state) => {
      state.isImageEnabled = !state.isImageEnabled;
      try {
        localStorage.setItem("isImageEnabled", state.isImageEnabled); // 同步更新 localStorage
      } catch (e) {
        console.error("LocalStorage 写入失败", e);
      }
    },
  },
});

export const { setTarget, toggleImageMode } = userSettingSlice.actions;
export default userSettingSlice.reducer;
