import { Flex, Typography } from "antd";
import "./FXBaoGaoCard.css";

const { Text, Link, Title } = Typography;

export default function FXBaoGaoCard({ item = {}, style = {} }) {
  return (
    <Flex
      className="report-card"
      style={{
        ...style,
      }}
      gap={12}
      align="flex-start">
      {/* 序号展示（左侧） */}
      <Flex className="order-badge" justify="center" align="center">
        {item.order}
      </Flex>

      {/* 主要内容区域（右侧） */}
      <Flex vertical flex={1} style={{ overflow: "hidden" }}>
        <Link href={item.url} target="_blank" className="report-link">
          <Title className="report-title">{item.title}</Title>
        </Link>

        {/* </Text> */}

        {/* 底部元信息 */}
        <Flex
          justify="space-between"
          style={{ color: "#8c8c8c", fontSize: 13, marginTop: ".5rem" }}>
          <Text type="secondary">{item.extra_content?.created_at}</Text>
          {item.extra_content?.authors?.[0] && (
            <Link
              className="author-link"
              href={item.extra_content.authors[0].url}
              target="_blank">
              {item.extra_content.authors[0].name}
            </Link>
          )}
        </Flex>
      </Flex>
    </Flex>
  );
}
