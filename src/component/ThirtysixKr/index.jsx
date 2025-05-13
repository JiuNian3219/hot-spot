import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import {
  items,
  getHotDataByTab,
  initErrorMessage,
  loaderErrorMessage,
  getCardListByTab,
} from "./ThirtySixKrData";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  PAGE_SIZE,
  SITES_URL,
  sortByOrder,
  processCurrentPage,
} from "../Common/commonData";

// sticky视乎有问题，没有正确粘连在顶部
export function ThirtySixKr({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("newsFlashes");
  const onChange = (key) => {
    setTab(key);
  };

  const pageTotal = useRef(initData.initHotData?.total);
  const [hotRankings, setHotRankings] = useState([]);

  const isLoading = useRef(false);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    isLoading.current = true;
    setHotRankings([]);

    const fetchData = async () => {
      try {
        let newData;
        newData = await getHotDataByTab(1, tab);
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
          messageApi.error(initErrorMessage[tab]);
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
      newData = await getHotDataByTab(currentPage, tab, currentPageSize);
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
      messageApi.error(loaderErrorMessage[tab]);
    } finally {
      isLoading.current = false;
    }
  };

  // 1. 监听窗口大小变化，并调整容器高度
  useEffect(() => {
    const handleResize = () => {
      if (isLoading.current) return;

      const windowHeight = window.innerHeight;
      const cardHeight = 100;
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
        style={{
          overflow: "visible" /* 必须设置 */,
          minHeight: "100vh" /* 建议设置 */,
        }}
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
          <a target="_blank" href={SITES_URL["36kr"][tab]}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>{getCardListByTab(tab, hotRankings)}</Flex>
      </InfiniteScroll>
    </div>
  );
}
