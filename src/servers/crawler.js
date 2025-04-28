import request from "@/servers/axiosConfig";
import api from "@/servers/apiConfig";

/**
 * 获取知乎热榜数据
 * @returns 
 */
export function getZhihuHot() {
  return request(api.zhihu.hot);
}

/**
 * 获取知乎热榜分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getZhihuHotPage(page, pageSize) {
  return request(api.zhihu.hotPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取懂车帝热榜数据
 * @returns 
 */
export function getDongchediHot() {
  return request(api.dongchedi.hot);
}

/**
 * 获取发现报告日榜数据
 * @returns 
 */
export function getFxbaogaoDaily() {
  return request(api.fxbaogao.daily);
}

/**
 * 获取发现报告周榜数据
 * @returns 
 */
export function getFxbaogaoWeekly() {
  return request(api.fxbaogao.weekly);
}

/**
 * 获取发现报告月榜数据
 * @returns 
 */
export function getFxbaogaoMonthly() {
  return request(api.fxbaogao.monthly);
}

/**
 * 获取腾讯新闻置顶数据
 * @returns 
 */
export function getQQnewsTop() {
  return request(api.qqnews.top);
}

/**
 * 获取腾讯新闻热榜数据
 * @returns 
 */
export function getQQnewsHot() {
  return request(api.qqnews.hot);
}

/**
 * 获取腾讯新闻热榜分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getQQnewsHotPage(page, pageSize) {
  return request(api.qqnews.hotPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取腾讯新闻热问数据
 * @returns 
 */
export function getQQnewsHotQa() {
  return request(api.qqnews.hotQa);
}

/**
 * 获取腾讯新闻热问分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getQQnewsHotQaPage(page, pageSize) {
  return request(api.qqnews.hotQaPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取少数派最新数据
 * @returns 
 */
export function getSspaiLatest() {
  return request(api.sspai.latest);
}

/**
 * 获取少数派最新分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getSspaiLatestPage(page, pageSize) {
  return request(api.sspai.latestPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取少数派推荐数据
 * @returns 
 */
export function getSspaiRecommend() {
  return request(api.sspai.recommend);
}

/**
 * 获取少数派推荐分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getSspaiRecommendPage(page, pageSize) {
  return request(api.sspai.recommendPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取小饭桌热点数据
 * @returns 
 */
export function getXfzHot() {
  return request(api.xfz.hot);
}

/**
 * 获取小饭桌热点分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getXfzHotPage(page, pageSize) {
  return request(api.xfz.hotPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取小饭桌最新数据 
 * @returns 
 */
export function getXfzLatest() {
  return request(api.xfz.latest);
}

/**
 * 获取小饭桌最新分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getXfzLatestPage(page, pageSize) {
  return request(api.xfz.latestPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取澎湃新闻热榜数据
 * @returns 
 */
export function getThepaperHot() {
  return request(api.thepaper.hot);
}

/**
 * 获取澎湃新闻热榜分页数据
 * @param {number} page 
 * @param {number} pageSize 
 * @returns 
 */
export function getThepaperHotPage(page, pageSize) {
  return request(api.thepaper.hotPage, { params: { page, page_size: pageSize } });
}

// 以下接口暂未支持
/**
 * 获取微博置顶数据
 * @returns 
 */
export function getWeiboTop() {
  return request(api.weibo.top);
}

/**
 * 获取微博热榜数据
 * @returns 
 */
export function getWeiboHot() {
  return request(api.weibo.hot);
}

/**
 * 获取36氪快讯数据
 * @returns 
 */
export function getKrFlash() {
  return request(api.kr.flash);
}

/**
 * 获取36氪快讯分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getKrFlashPage(page, pageSize) {
  return request(api.kr.flashPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取36氪最新数据
 * @returns 
 */
export function getKrLatest() {
  return request(api.kr.latest);
}

/**
 * 获取36氪最新分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getKrLatestPage(page, pageSize) {
  return request(api.kr.latestPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取36氪综合数据
 * @returns 
 */
export function getKrZonghe() {
  return request(api.kr.zonghe);
}

/**
 * 获取36氪综合分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getKrZonghePage(page, pageSize) {
  return request(api.kr.zonghePage, { params: { page, page_size: pageSize } });
}

/**
 * 获取36氪热点数据
 * @returns 
 */
export function getKrHot() {
  return request(api.kr.hot);
}

/**
 * 获取36氪热点分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getKrHotPage(page, pageSize) {
  return request(api.kr.hotPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取36氪收藏数据
 * @returns 
 */
export function getKrBookmark() {
  return request(api.kr.bookmark);
}

/**
 * 获取36氪收藏分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getKrBookmarkPage(page, pageSize) {
  return request(api.kr.bookmarkPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取IT之家最新数据
 * @returns 
 */
export function getIthomeLatest() {
  return request(api.ithome.latest);
}

/**
 * 获取IT之家最新分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getIthomeLatestPage(page, pageSize) {
  return request(api.ithome.latestPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取IT之家热评榜数据
 * @returns
 */
export function getIthomeHot() {
  return request(api.ithome.hot);
}

/**
 * 获取IT之家日榜数据
 * @returns
 */
export function getIthomeDaily() {
  return request(api.ithome.daily);
}

/**
 * 获取IT之家周榜数据
 * @returns
 */
export function getIthomeWeekly() {
  return request(api.ithome.weekly);
}

/**
 * 获取IT之家月榜数据
 * @returns
 */
export function getIthomeMonthly() {
  return request(api.ithome.monthly);
}

/**
 * 获取百度贴吧热议榜数据
 * @returns
 */
export function getTiebaHot() {
  return request(api.tieba.hot);
}

/**
 * 获取百度贴吧热议榜分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getTiebaHotPage(page, pageSize) {
  return request(api.tieba.hotPage, { params: { page, page_size: pageSize } });
}

/**
 * 获取抖音热榜数据
 * @returns
 */
export function getDouyinHot() {
  return request(api.douyin.hot);
}

/**
 * 获取抖音热榜分页数据
 * @param {number} page 页数
 * @param {number} pageSize 每页数据量
 * @returns 
 */
export function getDouyinHotPage(page, pageSize) {
  return request(api.douyin.hotPage, { params: { page, page_size: pageSize } });
}


