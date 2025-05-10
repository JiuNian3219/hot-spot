import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef, useEffect } from "react";
import {
  items,
  getHotDataByTab,
  initErrorMessage,
  loaderErrorMessage,
  getCardListByTab,
} from "./ThirtySixKrData";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { sortByOrder } from "../Common/commonData";
import { PAGE_SIZE } from "../Common/commonData";

// sticky视乎有问题，没有正确粘连在顶部
export function ThirtySixKr({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [tab, setTab] = useState("newsFlashes");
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
        newData = await getHotDataByTab(page.current, tab);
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
          messageApi.error(initErrorMessage[tab]);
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
      newData = await getHotDataByTab(page.current, tab);
      sortByOrder(newData?.items || []);
      // 阻止相同渲染
      if (newData?.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length))
        return;
      if (newData) {
        setHotRankings((prev) => prev.concat(newData?.items));
      }
      pageTotal.current = newData.total;
    } catch (error) {
      messageApi.error(loaderErrorMessage[tab]);
    }
  };

  return (
    <div>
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
