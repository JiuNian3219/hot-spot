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
        style={{
          color: "black",
        }}
        defaultActiveKey="allSite"
        items={items}
      />
      {getComponentByTab(tab)}
    </Flex>
  );
}
