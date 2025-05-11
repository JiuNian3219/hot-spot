import { Flex, Divider, Skeleton } from "antd";
import { useState, useRef } from "react";
import { items } from "./DCDiData";
import { DCDiCard } from "./DCDiCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { PAGE_SIZE, SITES_URL, sortByOrder } from "../Common/commonData";

export function DCDi({ initHotRankings }) {
  const hotRankings = useRef(sortByOrder(initHotRankings));
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current.slice(0, PAGE_SIZE)
  );

  const loaderMoreData = () => {
    setShowHotRankings((prev) =>
      prev.concat(
        hotRankings.current.slice(
          showHotRankings.length,
          showHotRankings.length + PAGE_SIZE
        )
      )
    );
  };

  return (
    <div>
      <InfiniteScroll
        dataLength={showHotRankings.length}
        next={loaderMoreData}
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
          <a target="_blank" href={SITES_URL.dcDi}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {showHotRankings.map((v, i) => (
            <div key={"热搜" + i}>
              <DCDiCard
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
