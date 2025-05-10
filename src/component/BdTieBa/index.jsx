import { Tabs, Flex, Divider, List, Skeleton, message } from "antd";
import { useState, useRef } from "react";
import { PAGE_SIZE } from "./BdTieBaData";
import { SITES_URL, sortByOrder } from "../Common/commonData";
import { BdTieBaCard } from "./BdTieBaCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { tieba } from "@/servers/crawler";

export function BdTieBa({ initData }) {
  const [messageApi, contextHolder] = message.useMessage();

  const page = useRef(1);
  const [hotRankings, setHotRankings] = useState(
    initData.initHotData?.items || []
  );

  const fetchMoreData = async () => {
    page.current += 1;
    try {
      const newData = await tieba.getHotPage(page.current, PAGE_SIZE);
      sortByOrder(newData.items);
      if (newData.items === hotRankings.slice(-PAGE_SIZE, hotRankings.length))
        return;
      if (newData) {
        setHotRankings((prev) => prev.concat(newData?.items));
      }
    } catch (e) {
      messageApi.error("热门话题数据加载失败。");
    }
  };

  return (
    <div>
      {contextHolder}
      <Divider style={{ margin: "0" }} />
      <InfiniteScroll
        dataLength={hotRankings.length}
        next={fetchMoreData}
        hasMore={hotRankings.length < initData.initHotData?.total}
        loader={
          <Skeleton
            avatar
            paragraph={{ rows: 1 }}
            style={{ padding: 12 }}
            active
          />
        }
        endMessage={
          <a target="_blank" href={SITES_URL.bdTieBa}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {hotRankings.map((v, i) => (
            <div key={"BdTieBa" + i}>
              <BdTieBaCard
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
