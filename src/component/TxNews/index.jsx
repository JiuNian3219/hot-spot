import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import { items, PAGE_SIZE, TABS } from "./TxNesData";
import { TxNewsCard } from "./TxNewsCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { getQQnewsHotPage, getQQnewsHotQaPage } from "@/servers/crawler";

// TODO 根据不同的tab处理不同的数据传入card展示, 置顶以及一些icon
export function TxNews({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("hotSpot");
  const onChangeTab = (key) => {
    setTab(key);
  };
  const page = useRef(1);
  const pageTotal = useRef(initData.initHotData.total);
  const [hotRankings, setHotRankings] = useState(initData.initHotData.items);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        let newData;
        if (tab === TABS.hotSpot) {
          page.current = 1;
          newData = await getQQnewsHotPage(page.current, PAGE_SIZE);
          pageTotal.current = newData.total;
          console.log(newData);
        } else if (tab === TABS.hotQuestion) {
          page.current = 1;
          newData = await getQQnewsHotQaPage(page.current, PAGE_SIZE);
          pageTotal.current = newData.total;
        }
        // 阻止相同渲染
        if (newData?.items === hotRankings) return;
        if (isMounted && newData) {
          setHotRankings(newData?.items || []);
        }
      } catch (error) {
        if (isMounted) {
          const errorMessage = {
            [TABS.hotSpot]: "热榜信息获取失败",
            [TABS.hotQuestion]: "热问信息获取失败",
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
        newData = await getQQnewsHotPage(page.current, PAGE_SIZE);
      } else if (tab === TABS.hotQuestion) {
        newData = await getQQnewsHotQaPage(page.current, PAGE_SIZE);
      }
      // 阻止相同渲染
      if (newData?.items === hotRankings) return;
      if (newData) {
        setHotRankings(hotRankings.concat(newData?.items));
      }
    } catch (error) {
      const errorMessage = {
        [TABS.hotSpot]: "热榜信息加载失败",
        [TABS.hotQuestion]: "热问信息加载失败",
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
      {tab === "hotSpot" && (
        <>
          <TxNewsCard tab={tab} item={initData.hotRankingsTop[0]} />
          <Divider style={{ margin: "0" }} />
        </>
      )}
      <InfiniteScroll
        dataLength={hotRankings.length}
        next={fetchMoreData}
        hasMore={hotRankings.length < pageTotal.current}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL.txXinWen[tab]}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {hotRankings.map((v, i) => (
            <div key={tab + i}>
              <TxNewsCard
                tab={tab}
                item={v}
                style={{
                  borderRadius: `${
                    i === hotRankings.length && "0 0 0.3rem 0.3rem"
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
