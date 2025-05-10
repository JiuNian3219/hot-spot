import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import { items, TABS } from "./XFZuoData";
import { XFZuoCard } from "./XFZuoCard";
import { SITES_URL, sortByOrder } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { xfz } from "@/servers/crawler";
import { PAGE_SIZE } from "../Common/commonData";

export function XFZuo({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("hotSpot");
  const onChange = (key) => {
    setTab(key);
  };
  const page = useRef(1);
  const pageTotal = useRef(initData.initHotData?.total);
  const [hotRankings, setHotRankings] = useState(
    sortByOrder(initData.initHotData?.items) || []
  );

  useEffect(() => {
    let isMounted = true;
    //防止切换tab时旧数据渲染
    setHotRankings([]);

    const fetchData = async () => {
      try {
        let newData;
        page.current = 1;
        if (tab === TABS.hotSpot) {
          newData = await xfz.getHotPage(page.current, PAGE_SIZE);
        } else if (tab === TABS.news) {
          newData = await xfz.getLatestPage(page.current, PAGE_SIZE);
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
        console.log("newDAta", tab, newData);
      } catch (error) {
        console.log(error);
        if (isMounted) {
          const errorMessage = {
            [TABS.hotSpot]: "热点信息获取失败",
            [TABS.news]: "最新资讯获取失败",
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
      if (tab === TABS.hotSpot) {
        newData = await xfz.getHotPage(page.current, PAGE_SIZE);
      } else if (tab === TABS.news) {
        newData = await xfz.getLatestPage(page.current, PAGE_SIZE);
      }
      sortByOrder(newData?.items);
      // 阻止相同渲染
      if (newData?.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length))
        return;
      if (newData) {
        setHotRankings((prev) => prev.concat(newData?.items));
      }
    } catch (error) {
      const errorMessage = {
        [TABS.hotSpot]: "热点信息加载失败",
        [TABS.news]: "最新资讯加载失败",
      }[tab];
      messageApi.error(errorMessage);
    }
  };

  return (
    <div>
      {contextHolder}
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
          <a target="_blank" href={SITES_URL.xfZuo}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {hotRankings.map((v, i) => (
            <div key={tab + i}>
              <XFZuoCard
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
