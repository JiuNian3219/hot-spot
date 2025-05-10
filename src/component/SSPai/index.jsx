import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import { items, TABS } from "./SSPaiData";
import { SSPaiCard } from "./SSPaiCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { sspai } from "@/servers/crawler";
import { sortByOrder } from "../Common/commonData";
import { PAGE_SIZE } from "../Common/commonData";

export function SSPai({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("recommend");
  const onChange = (key) => {
    setTab(key);
  };
  const page = useRef(1);
  const pageTotal = useRef(initData.initHotData?.total);
  const [hotRankings, setHotRankings] = useState(
    sortByOrder(initData.initHotData?.items || [])
  );

  useEffect(() => {
    let isMounted = true;
    setHotRankings([]);

    const fetchData = async () => {
      try {
        let newData;
        page.current = 1;
        if (tab === TABS.recommend) {
          newData = await sspai.getRecommendPage(page.current, PAGE_SIZE);
        } else if (tab === TABS.hottest) {
          newData = await sspai.getLatestPage(page.current, PAGE_SIZE);
        }
        pageTotal.current = newData.total;
        sortByOrder(newData?.items);
        // 阻止相同渲染
        if (
          newData?.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length)
        )
          return;
        if (isMounted && newData) {
          setHotRankings(newData?.items || []);
        }
      } catch (error) {
        console.log(error);
        if (isMounted) {
          const errorMessage = {
            [TABS.recommend]: "推荐信息获取失败",
            [TABS.hottest]: "最热信息获取失败",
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

  const fetchMoreData = async () => {
    try {
      let newData;
      page.current += 1;
      if (tab === TABS.hottest) {
        newData = await sspai.getLatestPage(page.current, PAGE_SIZE);
      } else if (tab === TABS.recommend) {
        newData = await sspai.getRecommendPage(page.current, PAGE_SIZE);
      }
      sortByOrder(newData?.items);
      // 阻止相同渲染
      if (newData?.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length))
        return;
      if (newData) {
        setHotRankings((prev) => prev.concat(newData?.items));
      }
      pageTotal.current = newData.total;
    } catch (error) {
      const errorMessage = {
        [TABS.recommend]: "推荐信息加载失败",
        [TABS.hottest]: "最热信息加载失败",
      }[tab];
      messageApi.error(errorMessage);
    }
  };

  return (
    <div>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="recommend"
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
        dataLength={hotRankings.length}
        next={fetchMoreData}
        hasMore={hotRankings.length < pageTotal.current}
        loader={
          <Skeleton
            avatar
            paragraph={{ rows: 1 }}
            active
            style={{ padding: 12 }}
          />
        }
        endMessage={
          <a target="_blank" href={SITES_URL.ssPai}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {hotRankings.map((v, i) => (
            <div key={tab + i}>
              <SSPaiCard
                item={v}
                style={{
                  borderRadius: `${
                    i === hotRankings.length - 1 && "0 0 0.3rem 0.3rem"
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
