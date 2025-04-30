import { Tabs, Flex, Divider, List, Skeleton } from "antd";
import { useState } from "react";
import { items } from "./ThirtySixKrData";
import { ThirtySixKrCard } from "./ThirtySixKrCard";
import { TSKrNewsFlashesCard } from "./TSKrNewsFlashesCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";

// TODO 根据不同的tab处理不同的数据传入card展示
// sticky视乎有问题，没有正确粘连在顶部
export function ThirtySixKr() {
  const [tab, setTab] = useState("newsFlashes");
  const onChange = (key) => {
    setTab(key);
  };
  const [data, setData] = useState(Array.from({ length: 20 }));

  const fetchMoreData = () => {
    setTimeout(() => {
      setData(data.concat(Array.from({ length: 20 })));
    }, 1500);
  };

  const getCardListByTab = (tab) => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const beforeMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 1
    );

    const todayCardArray = [
      <div
        key="todayNewsFlashes"
        style={{
          background: "#fff7e8",
          position: "sticky",
          top: 0,
          zIndex: 10,
          padding: "10px",
        }}>
        今天
      </div>,
    ];

    const yesterdayCardArray = [];

    let cardList = [];

    if (tab === "newsFlashes") {
      data.forEach((item, i) => {
        if (item?.created_at >= midnight) {
          todayCardArray.push(
            <TSKrNewsFlashesCard key={tab + i} item={item} />
          );
        } else if (item?.created_at >= beforeMidnight) {
          yesterdayCardArray.push(
            <TSKrNewsFlashesCard key={tab + i} item={item} />
          );
        }
      });

      if (yesterdayCardArray.length === 1) {
        yesterdayCardArray.pop(
          <div
            key="yesterdayNewsFlashes"
            style={{
              background: "#fff7e8",
              position: "sticky",
              top: 0,
              zIndex: 11,
              padding: "10px",
            }}>
            昨天
          </div>
        );
      }

      cardList = [...todayCardArray, ...yesterdayCardArray];
    } else {
      cardList = data.map((item, i) => (
        <ThirtySixKrCard key={tab + i} item={item} tab={tab} />
      ));
    }

    return cardList;
  };

  return (
    <div>
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="newsFlashes"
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
      <InfiniteScroll
        dataLength={data.length}
        next={() => fetchMoreData()}
        hasMore={data.length < 100}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL["36kr"][tab]}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>{getCardListByTab(tab)}</Flex>
      </InfiniteScroll>
    </div>
  );
}
