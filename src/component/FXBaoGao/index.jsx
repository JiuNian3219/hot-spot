import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useEffect, useState, useRef } from "react";
import { items, TABS } from "./FXBaoGaoData";
import FXBaoGaoCard from "./FXBaoGaoCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { fxbaogao } from "@/servers/crawler";

export default function FXBaoGao({ initHotRankings }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("today");
  const onChange = (key) => {
    setTab(key);
  };
  // 发现报告做了一点反爬，处理后乱序
  const hotRankings = useRef(initHotRankings.sort((a, b) => a.order - b.order));
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current.slice(0, 20)
  );

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        let newData;
        if (tab === TABS.today) {
          newData = await fxbaogao.getDaily();
        } else if (tab === TABS.theWeek) {
          newData = await fxbaogao.getWeekly();
        } else if (tab === TABS.theMonth) {
          newData = await fxbaogao.getMonthly();
        }
        // 反扒后乱序，正序
        newData.sort((a, b) => a.order - b.order);
        // 阻止相同渲染
        if (newData === hotRankings) return;
        if (isMounted && newData) {
          hotRankings.current = newData;
          setShowHotRankings(newData.slice(0, 20));
        }
      } catch (error) {
        if (isMounted) {
          const errorMessage = {
            [TABS.today]: "日榜信息获取失败",
            [TABS.theWeek]: "周榜信息获取失败",
            [TABS.theMonth]: "月榜信息获取失败",
          }[tab];
          messageApi.error(errorMessage);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [tab, messageApi]);

  const loaderMoreData = () => {
    setShowHotRankings(
      showHotRankings.concat(
        hotRankings.slice(showHotRankings.length, showHotRankings.length + 20)
      )
    );
  };

  return (
    <div>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="today"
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
        dataLength={showHotRankings.length}
        next={() => loaderMoreData()}
        hasMore={showHotRankings.length < hotRankings.current.length}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL.fxBaoGao}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {showHotRankings.map((v, i) => (
            <div key={tab + i}>
              <FXBaoGaoCard
                item={v}
                style={{
                  borderRadius: `${
                    i === showHotRankings.length && "0 0 0.3rem 0.3rem"
                  }`,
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
