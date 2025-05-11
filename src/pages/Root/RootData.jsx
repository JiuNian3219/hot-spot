import { Link } from "react-router";

const items = [
  {
    key: "subscribe",
    label: <Link to={"/subscribe"}>订阅</Link>,
  },
  {
    key: "comprehensive",
    label: <Link to={"/comprehensive"}>综合</Link>,
  },
  {
    key: "technology",
    label: <Link to={"/technology"}>科技</Link>,
  },
  {
    key: "entertainment",
    label: <Link to={"/entertainment"}>娱乐</Link>,
  },
];

export { items };
