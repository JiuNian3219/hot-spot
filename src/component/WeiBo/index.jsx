import { Flex, Divider, Skeleton } from "antd";
import { useState, useRef } from "react";
import { items } from "./WeiBoData";
import { WeiBoCard } from "./WeiBoCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { SITES_URL, sortByOrder } from "../Common/commonData";
// TODO需要配置图片，需要数据完善
export function WeiBo({ initData }) {
  const hotRankings = useRef(sortByOrder(initData.initHotData.items));
  const [showHotRankings, setShowHotRankings] = useState(
    hotRankings.current.slice(0, 20)
  );

  const loaderMoreData = () => {
    setShowHotRankings(
      showHotRankings.concat(
        hotRankings.slice(showHotRankings.length, showHotRankings.length + 20)
      )
    );
  };
  console.log(initData);

  return (
    <div>
      <WeiBoCard
        item={initData.hotRankingsTop[0]}
        style={{
          borderRadius: "0.3rem 0.3rem 0 0",
        }}
      />
      <Divider style={{ margin: "0" }} />

      <InfiniteScroll
        dataLength={showHotRankings.length}
        next={() => loaderMoreData()}
        hasMore={showHotRankings.length < hotRankings.length}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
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
                    i === showHotRankings.length && "0 0 0.3rem 0.3rem"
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
