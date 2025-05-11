import { Flex, Divider, Skeleton } from "antd";
import { useState, useRef } from "react";
import { PAGE_SIZE } from "./WeiBoData";
import { WeiBoCard } from "./WeiBoCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { SITES_URL, sortByOrder } from "../Common/commonData";

export function WeiBo({ initData }) {
  const hotRankings = useRef(sortByOrder(initData.initHotData?.items) || []);
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current?.slice(0, PAGE_SIZE)
  );

  const loaderMoreData = () => {
    setShowHotRankings(
      showHotRankings.concat(
        hotRankings.current.slice(
          showHotRankings.length,
          showHotRankings.length + PAGE_SIZE
        )
      )
    );
  };

  return (
    <div>
      <WeiBoCard
        item={
          Array.isArray(initData.hotRankingsTop) && initData.hotRankingsTop[0]
        }
        style={{
          borderRadius: "0.3rem 0.3rem 0 0",
        }}
        top={true}
      />
      <Divider style={{ margin: "0" }} />

      <InfiniteScroll
        dataLength={showHotRankings.length}
        next={() => loaderMoreData()}
        hasMore={showHotRankings.length < hotRankings.current.length}
        loader={
          <Skeleton
            avatar
            paragraph={{ rows: 1 }}
            style={{ padding: 12 }}
            active
          />
        }
        endMessage={
          <a target="_blank" href={SITES_URL.xlWeiBo}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {showHotRankings.map((v, i) => (
            <div key={"热搜" + i}>
              <WeiBoCard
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
