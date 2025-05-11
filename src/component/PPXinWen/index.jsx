import { Tabs, Flex, Divider, List, message, Skeleton } from "antd";
import { useState, useRef } from "react";
import { items } from "./PPXinWenData";
import { PPXinWenCard } from "./PPXinWenCard";
import { SITES_URL, sortByOrder } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";
import { thepaper } from "@/servers/crawler";
import { PAGE_SIZE } from "../Common/commonData";

export function PPXinWen({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();
  const pageTotal = useRef(initData.initHotData?.total);
  const page = useRef(1);
  const [hotRankings, setHotRankings] = useState(
    initData.initHotData?.items || []
  );
  const [loading, setLoading] = useState(false);

  const fetchMoreData = async () => {
    if (loading) return;

    setLoading(true);
    try {
      page.current += 1;
      const newData = await thepaper.getHotPage(page.current, PAGE_SIZE);
      pageTotal.current = newData.total;
      sortByOrder(newData.items);

      if (newData?.items?.length) {
        setHotRankings((prev) => [...prev, ...newData.items]);
      }
    } catch (e) {
      messageApi.error("热榜数据加载失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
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
            <div key={"澎湃新闻热榜" + i}>
              <PPXinWenCard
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
