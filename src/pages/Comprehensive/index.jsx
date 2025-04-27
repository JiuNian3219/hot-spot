import { Tabs, Menu, Flex } from "antd";
import { items, getComponentByTab } from "./comprehensiveData";
import { useLocation } from "react-router";

export default function Comprehensive() {
  // TODO根据tab选择不同的site
  const location = useLocation();
  const tab = new URLSearchParams(location.search).get("tab") || "allSite";
  return (
    <Flex vertical={true} style={{ width: "50rem" }} gap={"0.5rem"}>
      <Tabs
        tabBarStyle={{
          boxShadow:
            "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px",
        }}
        defaultActiveKey="allSite"
        items={items}
      />
      {getComponentByTab(tab)}
    </Flex>
  );
}
