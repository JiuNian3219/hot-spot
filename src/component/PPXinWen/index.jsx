import { Tabs, Flex, Divider, List, Skeleton } from "antd";
import { useState } from "react";
import { items } from "./PPXinWenData";
import { PPXinWenCard } from "./PPXinWenCard";
import { SITES_URL } from "../Common/commonData";
import InfiniteScroll from "react-infinite-scroll-component";

export function PPXinWen() {
  const [data, setData] = useState(Array.from({ length: 20 }));

  const fetchMoreData = () => {
    setTimeout(() => {
      setData(data.concat(Array.from({ length: 20 })));
    }, 1500);
  };

  return (
    <div>
      <Divider style={{ margin: "0" }} />
      <InfiniteScroll
        dataLength={data.length}
        next={() => fetchMoreData()}
        hasMore={data.length < 100}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL.ssPai}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {data.map((_, i) => (
            <div key={"澎湃新闻热榜" + i}>
              <PPXinWenCard
                style={{
                  borderRadius: `${i === data.length && "0 0 0.3rem 0.3rem"}`,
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
