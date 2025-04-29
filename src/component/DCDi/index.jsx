import { Flex, Divider, Skeleton } from "antd";
import { useState } from "react";
import { items } from "./DCDiData";
import { DCDiCard } from "./DCDiCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { SITES_URL } from "../Common/commonData";
// TODO需要配置图片，需要数据完善
export function DCDi() {
  const [data, setData] = useState(Array.from({ length: 20 }));

  const fetchMoreData = () => {
    setTimeout(() => {
      setData(data.concat(Array.from({ length: 20 })));
    }, 1500);
  };

  return (
    <div>
      <InfiniteScroll
        dataLength={data.length}
        next={() => fetchMoreData()}
        hasMore={data.length < 50}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={
          <a target="_blank" href={SITES_URL.dcDi}>
            <Divider plain>查看更多</Divider>
          </a>
        }
        scrollableTarget="scrollableDiv">
        <Flex vertical={true}>
          {data.map((_, i) => (
            <div key={"热搜" + i}>
              <DCDiCard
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
