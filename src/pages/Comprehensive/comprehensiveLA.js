import { getFxbaogaoDaily } from "@/servers/crawler";
import { SITES } from "@/component/Common/commonData";
import { useLocation } from "react-router";
import { getHotRankingsByTab } from "./comprehensiveData";

// 根据tab获取数据
export default async function loader({ request }) {
  const url = new URL(request.url);
  const tab = url.searchParams.get("tab") || "";
  let initData;
  try {
    initData = await getHotRankingsByTab(tab);
  } catch (e) {
    initData = {};
  }

  return { tab, initData };
}
