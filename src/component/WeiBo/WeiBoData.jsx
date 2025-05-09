import { Link } from "react-router";
import IconFont from "../Common/IconFont";

const items = [
  {
    key: "today",
    label: "今日",
  },
  {
    key: "theWeek",
    label: "本周",
  },
  {
    key: "theMonth",
    label: "本月",
  },
];

const LABEL = Object.freeze({
  热: "hot",
  新: "new",
  沸: "hotter",
});

const PAGE_SIZE = 10;

export { items, LABEL, PAGE_SIZE };
