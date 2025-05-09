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
    key: "tech",
    label: <Link to={"/child"}>科技</Link>,
  },
  {
    key: "entertainment",
    label: <Link to={"/child"}>娱乐</Link>,
  },
];

export { items };
