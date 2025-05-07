import { Link } from "react-router";

const items = [
  {
    key: "hotSpot",
    label: "热点",
  },
  {
    key: "hotQuestion",
    label: "热问",
  },
];

const TABS = {
  hotSpot: "hotSpot",
  hotQuestion: "hotQuestion",
};

const PAGE_SIZE = 10;

export { items, TABS, PAGE_SIZE };
