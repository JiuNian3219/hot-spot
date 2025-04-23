import axios from "./axiosConfig";

export async function getSome() {
  let response;
  try {
    response = await axios.get("/");
  } catch (error) {
    console.error("请求失败", error);
  }
  return response;
}
