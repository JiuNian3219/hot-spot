import { Link } from "react-router";
import { SITES } from "@/component/Common/commonData";
import IconFont from "@/component/IconFont";
import { AllSite } from "@/component/AllSite";
import { WeiBo } from "@/component/WeiBo";
import { ZhiHu } from "@/component/ZhiHu";
import { ITHome } from "@/component/ITHome";
import { TxNews } from "@/component/TxNews";
import { BdTieBa } from "@/component/BdTieBa";
import { Dy } from "@/component/Dy";
import { SSPai } from "@/component/SSPai";
import { PPXinWen } from "@/component/PPXinWen";
import { ThirtySixKr } from "@/component/ThirtysixKr";
import FXBaoGao from "@/component/FXBaoGao";
import { DCDi } from "@/component/DCDi";
import { XFZuo } from "@/component/XFZuo";
import {
  fxbaogao,
  qqnews,
  weibo,
  tieba,
  douyin,
  sspai,
  thepaper,
  zhihu,
  dongchedi,
  ithome,
  xfz,
  kr36,
} from "@/servers/crawler";
import { useSelector } from "react-redux";
const PAGE_SIZE = 10;

const items = [
  // {
  //   key: SITES.allSite,
  //   label: <Link to={`/comprehensive?tab=${SITES.allSite}`}>全站</Link>,
  //   icon: (
  //     <IconFont
  //       icon={"#icon-S"}
  //       className={"icon-S"}
  //       width={"1.5rem"}
  //       height={"1.5rem"}
  //       viewBox={"-20 -25 100 100"}
  //     />
  //   ),
  // },
  {
    key: SITES.fxBaoGao,
    label: "发现报告",
    icon: (
      <IconFont
        icon={"#icon-weibiaoti-1-05"}
        className={"icon-weibiaoti-1-05"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.txXinWen,
    label: "腾讯新闻",
    icon: (
      <IconFont
        icon={"#icon-tengxunxinwen"}
        className={"icon-tengxunxinwen"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.xlWeiBo,
    label: "新浪微博",
    icon: (
      <IconFont
        icon={"#icon-xinlangweibo"}
        className={"icon-xinlangweibo"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.bdTieBa,
    label: "百度贴吧",
    icon: (
      <IconFont
        icon={"#icon-baidutieba"}
        className={"icon-baidutieba"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.dy,
    label: "抖音",
    icon: (
      <IconFont
        icon={"#icon-douyin"}
        className={"icon-douyin"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.ssPai,
    label: "少数派",
    icon: (
      <IconFont
        icon={"#icon-sspai"}
        className={"icon-sspai"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.ppXinWen,
    label: "澎湃新闻",
    icon: (
      <IconFont
        icon={"#icon-a_pengpaixinwen"}
        className={"icon-a_pengpaixinwen"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.zh,
    label: "知乎",
    icon: (
      <IconFont
        icon={"#icon-zhihu"}
        className={"icon-zhihu"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.dcDi,
    label: "懂车帝",
    icon: (
      <IconFont
        icon={"#icon-dongchedi"}
        className={"icon-dongchedi"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.itZhiJia,
    label: "IT之家",
    icon: (
      <IconFont
        icon={"#icon-itzhijia-copy-copy"}
        className={"icon-itzhijia-copy-copy"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
  {
    key: SITES.xfZuo,
    label: "小饭桌",
    icon: (
      <img
        style={{
          width: "1.5rem",
          height: "1.5rem",
          paddingTop: "0.4rem",
          marginRight: "-0.8rem",
          overflow: "visible",
        }}
        src="src/assets/xfZuo.svg"
        alt="小饭桌"
      />
    ),
  },
  {
    key: SITES["36kr"],
    label: "36氪",
    icon: (
      <IconFont
        icon={"#icon-a-36kr"}
        className={"icon-a-36kr"}
        width={"1.5rem"}
        height={"1.5rem"}
        viewBox={"-20 -25 100 100"}
      />
    ),
  },
];

/**
 * 根据tab获得对应的component
 * @param {String} tab
 * @param {String} hotRankings - 对应初始数据
 * @returns {JSX.Element} - 返回对应的组件
 */
const getComponentByTab = (tab, initData) => {
  switch (tab) {
    // case SITES.allSite:
    //   return <AllSite />;
    case SITES.xlWeiBo:
      return <WeiBo initData={initData} />;
    case SITES.zh:
      return <ZhiHu initData={initData} />;
    case SITES.itZhiJia:
      return <ITHome initData={initData} />;
    case SITES.txXinWen:
      return <TxNews initData={initData} />;
    case SITES.bdTieBa:
      return <BdTieBa initData={initData} />;
    case SITES.dy:
      return <Dy initData={initData} />;
    case SITES.ssPai:
      return <SSPai initData={initData} />;
    case SITES.ppXinWen:
      return <PPXinWen initData={initData} />;
    case SITES["36kr"]:
      return <ThirtySixKr initData={initData} />;
    case SITES.fxBaoGao:
      return <FXBaoGao initHotRankings={initData?.initHotData?.items} />;
    case SITES.dcDi:
      return <DCDi initHotRankings={initData?.initHotData?.items} />;
    case SITES.xfZuo:
      return <XFZuo initData={initData} />;
    default:
      return <FXBaoGao initHotRankings={initData?.initHotData?.items} />;
    // return <AllSite />;
  }
};

/**
 * 根据tab获得对应的component,的初始列表数据
 * @param {String} tab
 * @returns {Array} - 返回对应的列表数据
 */
const getInitHotDataByTab = async (tab) => {
  switch (tab) {
    // case SITES.allSite:
    //   return [];
    case SITES.xlWeiBo:
      return {
        initHotData: { items: await weibo.getHot() },
        hotRankingsTop: await weibo.getTop(),
      };
    case SITES.zh:
      return {
        initHotData: await zhihu.getHotPage(1, PAGE_SIZE),
      };
    case SITES.itZhiJia:
      return {
        initHotData: await ithome.getLatestPage(1, PAGE_SIZE),
      };
    case SITES.txXinWen:
      return {
        initHotData: await qqnews.getHotPage(1, PAGE_SIZE),
        hotRankingsTop: await qqnews.getTop(),
      };
    case SITES.bdTieBa:
      return {
        initHotData: await tieba.getHotPage(1, PAGE_SIZE),
      };
    case SITES.dy:
      return {
        initHotData: await douyin.getHotPage(1, PAGE_SIZE),
      };
    case SITES.ssPai:
      return {
        initHotData: await sspai.getRecommendPage(1, PAGE_SIZE),
      };
    case SITES.ppXinWen:
      return {
        initHotData: await thepaper.getHotPage(1, PAGE_SIZE),
      };
    case SITES["36kr"]:
      return {
        initHotData: await kr36.getFlashPage(1, PAGE_SIZE),
      };
    case SITES.fxBaoGao:
      return { initHotData: { items: await fxbaogao.getDaily() } };
    case SITES.dcDi:
      return {
        initHotData: { items: await dongchedi.getHot() },
      };
    case SITES.xfZuo:
      return {
        initHotData: await xfz.getHotPage(1, PAGE_SIZE),
      };
    default:
      return { initHotData: { items: await fxbaogao.getDaily() } };
  }
};

/**
 * 根据isImageEnable选择是否展示icon
 */
function getItems() {
  const isImageEnabled = useSelector(
    (state) => state.userSetting.isImageEnabled
  );
  return isImageEnabled
    ? items
    : items.map((i) => {
        delete i.icon;
        return i;
      });
}

export { getComponentByTab, getInitHotDataByTab, getItems };
