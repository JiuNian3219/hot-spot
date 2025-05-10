import { Tabs, Flex } from "antd";
import { getItems, getComponentByTab } from "./comprehensiveData";
import { useLoaderData, useNavigate } from "react-router";

export default function Comprehensive() {
  const { tab, initData } = useLoaderData();
  const navigate = useNavigate();
  return (
    <Flex vertical={true} style={{ width: "50rem" }} gap={"0.5rem"}>
      <Tabs
        style={{
          backgroundColor: "white",
          borderRadius: "0.3rem",
          padding: "0 12px",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        }}
        tabBarStyle={{ margin: 0 }}
        activeKey={tab}
        defaultActiveKey="allSite"
        items={getItems()}
        onChange={(key) => navigate(`/comprehensive?tab=${key}`)}
      />
      {getComponentByTab(tab, initData)}
    </Flex>
  );
}
