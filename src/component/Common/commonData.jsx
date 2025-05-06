import IconFont from "@/component/IconFont";
const SITES = Object.freeze({
  allSite: "allSite", // 全站
  fxBaoGao: "fxBaoGao", // 发现报告
  txXinWen: "txXinWen", // 腾讯新闻
  xlWeiBo: "xlWeiBo", // 新浪微博
  bdTieBa: "bdTieBa", // 百度贴吧
  dy: "dy", // 抖音
  ssPai: "ssPai", //少数派
  ppXinWen: "ppXinWen", //澎湃新闻
  zh: "zh", //知乎
  dcDi: "dcDi", //懂车帝
  itZhiJia: "itZhiJia", //IT之家
  xfZuo: "xFZuo", //小饭桌
  "36kr": "36kr", //36氪
});

const SITES_URL = Object.freeze({
  allSite: "",
  fxBaoGao: "https://www.fxbaogao.com/", // 发现报告 日榜，周榜，月榜
  txXinWen: {
    hotSpot: "https://news.qq.com/",
    hotQuestion: "https://news.qq.com/ch/qa",
  }, // 腾讯新闻， 热搜，热问
  xlWeiBo:
    "https://m.weibo.cn/p/106003type=25&t=3&disable_hot=1&filter_type=realtimehot", // 新浪微博，热搜
  bdTieBa: "https://tieba.baidu.com/hottopic/browse/topicList?res_type=1", // 百度贴吧, 热议榜
  dy: "https://www.douyin.com/hot", // 抖音, 热榜
  ssPai: "https://sspai.com/", //少数派, 最新最热
  ppXinWen: "https://www.thepaper.cn/", //澎湃新闻,热榜
  zh: "https://www.zhihu.com/hot", //知乎,热榜
  dcDi: "https://www-hl.dongchedi.com/search?keyword=%E7%83%AD%E6%90%9C%E6%A6%9C&currTab=1&city_name=%E8%90%8D%E4%B9%A1&search_mode=common", //懂车帝， 热搜榜
  itZhiJia: "https://it.ithome.com/", //IT之家 最新，日榜，周榜，月榜
  xfZuo: "https://www.xfz.cn/", //小饭桌
  "36kr": {
    newsFlashes: "https://www.36kr.com/newsflashes/catalog/0",
    webNews: "https://www.36kr.com/information/web_news/latest/",
    hotRenQi: "https://www.36kr.com/hot-list/renqi/2025-04-29/1",
    hotZongHe: "https://www.36kr.com/hot-list/zonghe/2025-04-29/1",
    hotShouCang: "https://www.36kr.com/hot-list/shoucang/2025-04-29/1",
  }, //36氪
});

// 通常页数大小
const PAGE_SIZE = 10;

/**
 * 原地按order字段排序（升序）
 * @param {Array} data - 要排序的数组
 */
function sortByOrder(data) {
  if (!Array.isArray(data)) return [];

  // 使用slice()创建新数组避免严格模式警告
  return data.sort((a, b) => {
    const orderA = Number(a?.order) || 0;
    const orderB = Number(b?.order) || 0;
    return orderA - orderB;
  });
}

/**
 * 将前三名和置顶换成图标
 * @param {string} order -排名前三名换图标
 * @param {boolean} top 是否是置顶
 * @returns number or icon
 */
const getOrderIcon = (order, top) => {
  if (top) return <IconFont icon={"#icon-zhiding"} />;

  const ORDER = {
    1: <IconFont icon={"#icon-tongyong-di"} className={"icon-tongyong-di"} />,
    2: <IconFont icon={"#icon-tongyong-di1"} className={"icon-tongyong-di1"} />,
    3: <IconFont icon={"#icon-tongyong-di2"} className={"icon-tongyong-di2"} />,
  };
  return ORDER[order] ?? order;
};
export { SITES, SITES_URL, PAGE_SIZE, sortByOrder, getOrderIcon };
