import { Tabs, Menu, Flex } from "antd";
import {
  items,
  getComponentByTab,
  getHotRankingsByTab,
} from "./comprehensiveData";
import { useLoaderData, useLocation } from "react-router";

export default function Comprehensive() {
  // TODO根据tab选择不同的site
  // const location = useLocation();
  // const tab = new URLSearchParams(location.search).get("tab") || "allSite";
  const { tab, initData } = useLoaderData();

  return (
    <Flex vertical={true} style={{ width: "50rem" }} gap={"0.5rem"}>
      <Tabs
        tabBarStyle={{
          backgroundColor: "white",
          borderRadius: "0.3rem",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        }}
        activeKey={tab}
        defaultActiveKey="allSite"
        items={items}
      />
      {getComponentByTab(tab, initData)}
    </Flex>
  );
}
