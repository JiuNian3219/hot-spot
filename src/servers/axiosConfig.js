import axios from "axios";

const instance = axios.create({
  baseURL: "http://127.0.0.1:5000",
  timeout: 10 * 1000,
});

// 防止短时间重复提交相同请求
let requestQueue = [];
const addRequestQueue = (config) => {
  requestQueue.push(config);
};

const removeRequestQueue = (config) => {
  requestQueue = requestQueue.filter((item) => item !== config);
};

const isRepeatRequest = (config) => {
  return requestQueue.includes(config);
};

instance.interceptors.request.use(
  (config) => {
    if (isRepeatRequest(config)) {
      return Promise.reject(new Error("请勿重复提交"));
    }
    addRequestQueue(config);
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => {
    removeRequestQueue(response.config);
    return response.data;
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          console.log("请重新登录");
          break;
        case 404:
          console.log("请求的资源不存在");
          break;
        default:
          console.log("服务器错误");
      }
    }
    return Promise.reject(error);
  }
);

export default instance;
