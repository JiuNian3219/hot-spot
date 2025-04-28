import { Flex } from "antd";

export function WeiBoCard({ item = {}, style = {} }) {
  return (
    <a href={`${item.url}`}>
      <Flex
        justify="space-between"
        align="center"
        style={{
          backgroundColor: "white",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
          ...style,
        }}>
        <Flex>
          {/* 需要替换成图片order,label */}
          <div>order{item.order}</div>
          <div>content{item.content}</div>
          <div>label</div>
        </Flex>
        <Flex>
          <div>
            <span>热度值: {item.hot}number</span>
          </div>
        </Flex>
      </Flex>
    </a>
  );
}
