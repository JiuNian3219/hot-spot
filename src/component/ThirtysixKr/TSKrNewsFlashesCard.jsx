import { Flex } from "antd";

export function TSKrNewsFlashesCard({ item = {}, style = {} }) {
  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      <Flex>
        <span style={{ backgroundColor: "blueviolet" }}>
          {item.created_at}创建时间
        </span>
        <a href={item.url} target="_blank">
          <span>{item.title}</span>
        </a>
      </Flex>
      <div>
        <span>{item.intro}</span>
        <a href={item.origin_link} target="_blank">
          原始链接
        </a>
      </div>
    </Flex>
  );
}
