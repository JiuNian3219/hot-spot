import { Link } from "react-router";

const items = [
  {
    key: "hotSpot",
    label: "热点",
  },
  {
    key: "news",
    label: "最新资讯",
  },
];

const TABS = Object.freeze({
  hotSpot: "hotSpot",
  news: "news",
});

export { items, TABS };
