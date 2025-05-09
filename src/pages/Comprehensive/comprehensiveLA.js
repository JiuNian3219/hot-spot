import { SITES } from "@/component/Common/commonData";
import { useLocation } from "react-router";
import { getInitHotDataByTab } from "./comprehensiveData";

// 根据tab获取数据
export default async function loader({ request }) {
  const url = new URL(request.url);
  const tab = url.searchParams.get("tab") || "txXinWen";
  let initData;
  try {
    initData = await getInitHotDataByTab(tab);
  } catch (e) {
    initData = {
      initHotData: {},
      hotRankingsTop: [],
    };
  }

  return { tab, initData };
}
