import { Tabs, Flex } from "antd";
import { useState } from "react";
import { items } from "./AllSiteData";
import { AllSiteCard } from "./AllSiteCard";

// TODO 根据不同的tab处理不同的数据传入card展示
export function AllSite() {
  const [tab, setTab] = useState("today");
  const onChange = (key) => {
    setTab(key);
  };
  return (
    <div>
      <Tabs defaultActiveKey="today" items={items} onChange={onChange} />
      <Flex vertical={true}>
        {Array.from({ length: 4 }).map((_, i) => (
          <AllSiteCard key={tab + i} />
        ))}
      </Flex>
    </div>
  );
}
