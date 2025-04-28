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
  fxBaoGao: "fxBaoGao", // 发现报告
  txXinWen: {
    hotSpot: "https://news.qq.com/",
    hotQuestion: "https://news.qq.com/ch/qa",
  }, // 腾讯新闻
  xlWeiBo:
    "https://m.weibo.cn/p/106003type=25&t=3&disable_hot=1&filter_type=realtimehot", // 新浪微博，热搜
  bdTieBa: "https://tieba.baidu.com/hottopic/browse/topicList?res_type=1", // 百度贴吧
  dy: "https://www.douyin.com/hot", // 抖音, 热榜
  ssPai: "ssPai", //少数派
  ppXinWen: "ppXinWen", //澎湃新闻
  zh: "https://www.zhihu.com/hot", //知乎,热榜
  dcDi: "dcDi", //懂车帝
  itZhiJia: "https://it.ithome.com/", //IT之家 最新，日榜，周榜，月榜
  xfZuo: "xFZuo", //小饭桌
  "36kr": "36kr", //36氪
});

export { SITES, SITES_URL };
