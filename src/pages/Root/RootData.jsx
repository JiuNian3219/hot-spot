import { Link } from "react-router";

const items = [
  {
    key: "subscribe",
    label: <Link to={"/child"}>订阅</Link>,
  },
  {
    key: "comprehensive",
    label: <Link to={"/comprehensive"}>综合</Link>,
  },
  {
    key: "community",
    label: <Link to={"/child"}>社区</Link>,
  },
  {
    key: "finance",
    label: <Link to={"/child"}>财经</Link>,
  },
  {
    key: "developing",
    label: <Link to={"/child"}>开发</Link>,
  },
];

export { items };
