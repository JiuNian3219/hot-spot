import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import { PAGE_SIZE, SITES_URL, sortByOrder } from "../Common/commonData";
import { getInitHotData, items, TABS } from "./ITHomeData";
import { ITHomeCard } from "./ITHomeCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { ithome } from "@/servers/crawler";

export function ITHome({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("newest");
  const onChange = (key) => {
    setTab(key);
  };
  const page = useRef(1);
  const pageTotal = useRef(initData.initHotData?.total);
  const hotRankings = useRef(sortByOrder(initData.initHotData?.items));
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current.slice(0, PAGE_SIZE)
  );

  useEffect(() => {
    let isMounted = true;
    // 防止旧数据显示
    setShowHotRankings([]);
    const fetchData = async () => {
      try {
        let newData;
        page.current = 1;
        // 获得分页数据
        if (tab === TABS.newest) {
          newData = await ithome.getLatestPage(page.current, PAGE_SIZE);
          // 阻止相同渲染
          if (newData?.items === hotRankings.current) return;
          if (!isMounted || !newData) return;

          sortByOrder(newData?.items);
          pageTotal.current = newData.total;
          setShowHotRankings(newData?.items || []);
          pageTotal.current = newData.total;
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
      // 获得分页数据
      if (tab === TABS.newest) {
        newData = await ithome.getLatestPage(page.current, PAGE_SIZE);
        sortByOrder(newData?.items);
        // 阻止相同渲染
        if (
          newData?.items ===
          hotRankings.current.slice(-PAGE_SIZE, hotRankings.current.length)
        )
          return;
        if (newData) {
          setShowHotRankings((prev) => prev.concat(newData?.items));
          return;
        }
      }
      // 获得hot数组数据
      newData = hotRankings.current.slice(
        showHotRankings.length,
        showHotRankings.length + PAGE_SIZE
      );
      setShowHotRankings((prev) => prev.concat(newData));
      pageTotal.current += PAGE_SIZE;
    } catch (error) {
      console.log(error);
      const errorMessage = {
        [TABS.hot]: "热评信息加载失败",
        [TABS.newest]: "最新信息加载失败",
        [TABS.theMonth]: "月榜加载失败",
        [TABS.theWeek]: "周榜加载失败",
        [TABS.today]: "日榜加载失败",
      }[tab];
      messageApi.error(errorMessage);
    }
  };

  return (
    <div>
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
            <div key={tab + i}>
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
