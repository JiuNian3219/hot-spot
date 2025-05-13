import { qqnews } from "@/servers/crawler";
import { Divider, Flex, message, Skeleton, Tabs } from "antd";
import { useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { items, TABS } from "./TxNewsData";
import { TxNewsCard } from "./TxNewsCard";
import {
  PAGE_SIZE,
  SITES_URL,
  sortByOrder,
  processCurrentPage,
} from "../Common/commonData";

export function TxNews({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("hotSpot");
  const onChangeTab = (key) => {
    setTab(key);
  };
  const page = useRef(1);
  const pageTotal = useRef(initData?.initHotData?.total);
  const [hotRankings, setHotRankings] = useState(
    sortByOrder(initData?.initHotData?.items || [])
  );

  const isLoading = useRef(false);
  const scrollContainerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    isLoading.current = true;
    setHotRankings([]);

    const fetchData = async () => {
      try {
        let newData;
        page.current = 1;
        if (tab === TABS.hotSpot) {
          newData = await qqnews.getHotPage(page.current, PAGE_SIZE);
        } else if (tab === TABS.hotQuestion) {
          newData = await qqnews.getHotQaPage(page.current, PAGE_SIZE);
        }
        pageTotal.current = newData.total;
        sortByOrder(newData?.items);
        // 阻止相同渲染
        if (
          newData?.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length)
        )
          return;
        if (isMounted && newData) {
          setHotRankings([]);
        }
      } catch (error) {
        if (isMounted) {
          const errorMessage = {
            [TABS.hotSpot]: "热榜信息获取失败",
            [TABS.hotQuestion]: "热问信息获取失败",
          }[tab];
          messageApi.error(errorMessage);
        }
      } finally {
        isLoading.current = false;
      }
    };
    fetchData();

    return () => {
      isMounted = false;
    };
  }, [tab, messageApi]);

  const fetchMoreData = async (pageSize = PAGE_SIZE) => {
    if (isLoading.current || hotRankings.length >= pageTotal.current) return;
    isLoading.current = true;

    const [currentPage, currentPageSize] = processCurrentPage(
      pageSize,
      pageTotal.current,
      hotRankings
    );

    try {
      let newData;
      if (tab === TABS.hotSpot) {
        newData = await qqnews.getHotPage(currentPage, currentPageSize);
      } else if (tab === TABS.hotQuestion) {
        newData = await qqnews.getHotQaPage(currentPage, currentPageSize);
      }
      if (!newData?.items) return;
      sortByOrder(newData?.items);
      // 获得剩余所有数据
      if (currentPageSize === newData?.total) {
        newData.items = newData?.items?.slice(
          hotRankings.length,
          newData?.total
        );
      }
      if (
        newData.items === hotRankings.slice(-newData?.items, hotRankings.length)
      )
        return;
      pageTotal.current = newData?.total;
      setHotRankings((prev) => prev.concat(newData?.items));
    } catch (error) {
      const errorMessage = {
        [TABS.hotSpot]: "热榜信息加载失败",
        [TABS.hotQuestion]: "热问信息加载失败",
      }[tab];
      messageApi.error(errorMessage);
    } finally {
      isLoading.current = false;
    }
  };

  // 1. 监听窗口大小变化，并调整容器高度
  useEffect(() => {
    const handleResize = () => {
      if (isLoading.current) return;

      const windowHeight = window.innerHeight;
      const cardHeight = cardRef?.current?.clientHeight || 100;
      const containerHeight = cardHeight * hotRankings?.length;
      const cardNum =
        Math.ceil((windowHeight - containerHeight) / cardHeight / 10) * 10;
      if (cardNum >= 10 && containerHeight < windowHeight) {
        fetchMoreData(cardNum);
      }
    };

    // 首次加载时执行
    handleResize();

    // 监听窗口变化
    window.addEventListener("resize", handleResize);

    // 组件卸载时移除监听
    return () => {
      window.removeEventListener("resize", handleResize);
    };
    // 依赖 hotRankings 确保数据更新后重新计算, 依赖isLoading否则会初始加载两次
  }, [isLoading.current, hotRankings.length]);

  return (
    <div ref={scrollContainerRef}>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="hotSpot"
        items={items}
        onChange={onChangeTab}
        tabBarStyle={{
          margin: "0",
          paddingLeft: "1rem",
          borderRadius: "0.3rem 0.3rem 0 0",
          backgroundColor: "white",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
        }}
      />
      {tab === "hotSpot" && initData?.hotRankingsTop?.[0] && (
        <>
          <TxNewsCard tab={tab} item={initData?.hotRankingsTop?.[0]} />
          <Divider style={{ margin: "0" }} />
        </>
      )}
      <InfiniteScroll
        dataLength={hotRankings?.length}
        next={fetchMoreData}
        hasMore={hotRankings?.length < pageTotal.current}
        loader={
          <Skeleton
            avatar
            paragraph={{ rows: 1 }}
            style={{ padding: 12 }}
            active
          />
        }
        endMessage={
          <a target="_blank" href={SITES_URL.txXinWen[tab]}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {hotRankings.map((v, i) => (
            <div ref={i === 0 ? cardRef : null} key={tab + i}>
              <TxNewsCard
                tab={tab}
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
