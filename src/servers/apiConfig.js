// 该文件用于配置接口的路径和请求方式
export default {
  // 请求方式 + 请求路径
  user: {
    code: "POST /user/code",
    login: "POST /user/login",
    logout: "POST /user/logout",
    info: "GET /user/info",
    subscribe: "PUT /user/subscribe",
    update: "PUT /user/update",
  },
  zhihu: {
    hot: "GET /zhihu/hot",
    hotPage: "GET /zhihu/hot/page",
  },
  dongchedi: {
    hot: "GET /dongchedi/hot",
  },
  fxbaogao: {
    daily: "GET /fxbaogao/daily",
    weekly: "GET /fxbaogao/weekly",
    monthly: "GET /fxbaogao/monthly",
  },
  qqnews: {
    top: "GET /qqnews/top",
    hot: "GET /qqnews/hot",
    hotPage: "GET /qqnews/hot/page",
    hotQa: "GET /qqnews/hot-qa",
    hotQaPage: "GET /qqnews/hot-qa/page",
  },
  sspai: {
    latest: "GET /sspai/latest",
    latestPage: "GET /sspai/latest/page",
    recommend: "GET /sspai/recommend",
    recommendPage: "GET /sspai/recommend/page",
  },
  xfz: {
    hot: "GET /xfz/hot",
    hotPage: "GET /xfz/hot/page",
    latest: "GET /xfz/latest",
    latestPage: "GET /xfz/latest/page",
  },
  thepaper: {
    hot: "GET /thepaper/hot",
    hotPage: "GET /thepaper/hot/page",
  },
  // 下方暂未支持
  weibo: {
    top: "GET /weibo/top",
    hot: "GET /weibo/hot",
  },
  kr: {
    flash: "GET /kr36/flash",
    flashPage: "GET /kr36/flash/page",
    latest: "GET /kr36/latest",
    latestPage: "GET /kr36/latest/page",
    zonghe: "GET /kr36/zonghe",
    zonghePage: "GET /kr36/zonghe/page",
    hot: "GET /kr36/hot",
    hotPage: "GET /kr36/hot/page",
    bookmark: "GET /kr36/bookmark",
    bookmarkPage: "GET /kr36/bookmark/page",
  },
  ithome: {
    latest: "GET /ithome/latest",
    latestPage: "GET /ithome/latest/page",
    hot: "GET /ithome/hot",
    daily: "GET /ithome/daily",
    weekly: "GET /ithome/weekly",
    monthly: "GET /ithome/monthly",
  },
  tieba: {
    hot: "GET /baidutieba/hot",
    hotPage: "GET /baidutieba/hot/page",
  },
  douyin: {
    hot: "GET /douyin/hot",
    hotPage: "GET /douyin/hot/page",
  },
};
