import { Tabs, Flex, Divider, List, Skeleton } from "antd";
import { useState } from "react";
import { items } from "./TxNesData";
import { TxNewsCard } from "./TxNewsCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";

// TODO 根据不同的tab处理不同的数据传入card展示, 置顶以及一些icon
export function TxNews() {
  const [tab, setTab] = useState("hotSpot");
  const onChange = (key) => {
    setTab(key);
  };
  const [data, setData] = useState(Array.from({ length: 20 }));

  const fetchMoreData = () => {
    setTimeout(() => {
      setData(data.concat(Array.from({ length: 20 })));
    }, 1500);
  };

  return (
    <div>
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="hotSpot"
        items={items}
        onChange={onChange}
        tabBarStyle={{
          margin: "0",
          paddingLeft: "1rem",
          borderRadius: "0.3rem 0.3rem 0 0",
          backgroundColor: "white",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
        }}
      />
      {tab === "hotSpot" && (
        <>
          <TxNewsCard tab />
          <Divider style={{ margin: "0" }} />
        </>
      )}
      <InfiniteScroll
        dataLength={data.length}
        next={() => fetchMoreData()}
        hasMore={data.length < 100}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL.txXinWen[tab]}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {data.map((_, i) => (
            <div key={tab + i}>
              <TxNewsCard
                tab
                style={{
                  borderRadius: `${i === data.length && "0 0 0.3rem 0.3rem"}`,
                }}
              />
              <Divider style={{ margin: "0" }} />
            </div>
          ))}
        </Flex>
      </InfiniteScroll>
    </div>
  );
}
