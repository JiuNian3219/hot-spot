import { Link } from "react-router";

const items = [
  {
    key: "today",
    label: "日榜",
  },
  {
    key: "theWeek",
    label: "周榜",
  },
  {
    key: "theMonth",
    label: "月榜",
  },
];

const TABS = Object.freeze({
  today: "today",
  theWeek: "theWeek",
  theMonth: "theMonth",
});

const PAGE_SIZE = 10;
export { items, TABS, PAGE_SIZE };
