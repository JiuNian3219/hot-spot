import { Link } from "react-router";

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

export { items, LABEL };
