import { processImageUrl } from "../Common/commonData";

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

// // 获取发现报告icon
// const formatOrderToIcon = {
//   1: processImageUrl(
//     "https://static.fxbaogao.com/pub/static/1647239519102.png"
//   ),
//   2: processImageUrl(
//     "https://static.fxbaogao.com/pub/static/1647239562568.png"
//   ),
//   3: processImageUrl(
//     "https://static.fxbaogao.com/pub/static/1647239592800.png"
//   ),
//   4: processImageUrl(
//     "https://static.fxbaogao.com/pub/static/1647239596003.png"
//   ),
//   5: processImageUrl(
//     "https://static.fxbaogao.com/pub/static/1647239598546.png"
//   ),
// };

// 获取发现报告icon
const formatOrderToIcon = {
  1: "https://static.fxbaogao.com/pub/static/1647239519102.png",
  2: "https://static.fxbaogao.com/pub/static/1647239562568.png",
  3: "https://static.fxbaogao.com/pub/static/1647239592800.png",
  4: "https://static.fxbaogao.com/pub/static/1647239596003.png",
  5: "https://static.fxbaogao.com/pub/static/1647239598546.png",
};

const PAGE_SIZE = 10;
export { items, TABS, PAGE_SIZE, formatOrderToIcon };
