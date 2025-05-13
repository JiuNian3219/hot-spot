import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import { PAGE_SIZE, SITES_URL, sortByOrder } from "../Common/commonData";
import { getInitHotData, items, TABS } from "./ITHomeData";
import { ITHomeCard } from "./ITHomeCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { ithome } from "@/servers/crawler";
import { processCurrentPage } from "../Common/commonData";

export function ITHome({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("newest");
  const onChange = (key) => {
    setTab(key);
  };

  const pageTotal = useRef(initData.initHotData?.total);
  const hotRankings = useRef(sortByOrder(initData.initHotData?.items));
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current.slice(0, PAGE_SIZE)
  );

  const isLoading = useRef(false);
  const scrollContainerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    isLoading.current = true;
    // 防止旧数据显示
    setShowHotRankings([]);
    const fetchData = async () => {
      try {
        let newData;

        // 获得分页数据
        if (tab === TABS.newest) {
          newData = await ithome.getLatestPage(1, PAGE_SIZE);
          // 阻止相同渲染
          if (newData?.items === hotRankings.current) return;
          if (!isMounted || !newData) return;

          sortByOrder(newData?.items);
          pageTotal.current = newData.total;
          setShowHotRankings([]);
          return;
        }

        // 获得hot数组数据
        newData = await getInitHotData(tab);

        // 阻止相同渲染，防止错误数据
        if (newData === hotRankings.current) return;
        if (!isMounted || !newData) return;
        sortByOrder(newData);
        hotRankings.current = newData;
        setShowHotRankings(hotRankings.current || []);
        pageTotal.current = hotRankings.current.length;
      } catch (error) {
        if (isMounted) {
          const errorMessage = {
            [TABS.hot]: "热评信息获取失败",
            [TABS.newest]: "最新信息获取失败",
            [TABS.theMonth]: "月榜获取失败",
            [TABS.theWeek]: "周榜获取失败",
            [TABS.today]: "日榜获取失败",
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
    if (isLoading.current || showHotRankings.length >= pageTotal.current)
      return;
    isLoading.current = true;

    const [currentPage, currentPageSize] = processCurrentPage(
      pageSize,
      pageTotal.current,
      showHotRankings
    );

    try {
      let newData;
      // 获得分页数据
      if (tab === TABS.newest) {
        newData = await ithome.getLatestPage(currentPage, currentPageSize);
        if (!newData?.items) return;
        sortByOrder(newData?.items);
        // 获得剩余所有数据
        if (currentPageSize === newData?.total) {
          newData.items = newData?.items?.slice(
            showHotRankings.length,
            newData?.total
          );
        }
        if (
          newData?.items ===
          hotRankings.current.slice(-PAGE_SIZE, hotRankings.current.length)
        )
          return;
        pageTotal.current = newData?.total;
        setShowHotRankings((prev) => prev.concat(newData?.items));
        return;
      }
      // 获得hot数组数据
      newData = hotRankings.current.slice(
        showHotRankings.length,
        showHotRankings.length + currentPageSize
      );
      setShowHotRankings((prev) => prev.concat(newData));
      pageTotal.current += currentPageSize;
    } catch (error) {
      const errorMessage = {
        [TABS.hot]: "热评信息加载失败",
        [TABS.newest]: "最新信息加载失败",
        [TABS.theMonth]: "月榜加载失败",
        [TABS.theWeek]: "周榜加载失败",
        [TABS.today]: "日榜加载失败",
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
      const containerHeight = cardHeight * showHotRankings?.length;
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
  }, [isLoading.current, showHotRankings.length]);

  return (
    <div ref={scrollContainerRef}>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
      <Tabs
        defaultActiveKey="newest"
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
        next={fetchMoreData}
        hasMore={showHotRankings.length < pageTotal.current}
        loader={
          <Skeleton
            avatar
            paragraph={{ rows: 1 }}
            active
            style={{ padding: 12 }}
          />
        }
        endMessage={
          <a target="_blank" href={SITES_URL.itZhiJia}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {showHotRankings?.map((v, i) => (
            <div ref={i === 0 ? cardRef : null} key={tab + i}>
              <ITHomeCard
                item={v}
                style={{
                  borderRadius: `${
                    i === showHotRankings.length - 1 && "0 0 0.3rem 0.3rem"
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
