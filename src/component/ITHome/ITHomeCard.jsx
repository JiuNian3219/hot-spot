import { Flex, Typography } from "antd";
import { ClockCircleOutlined, MessageOutlined } from "@ant-design/icons";
export function ITHomeCard({ item = {}, style = {} }) {
  const { Text } = Typography;

  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        borderRadius: "8px",
        overflow: "hidden",
        ...style,
      }}
      gap={16}>
      {/* Image section - responsive display */}
      <a href={item.url} style={{ flexShrink: 0 }}>
        <img
          src={item.extra_content?.photo_url}
          alt={item.title}
          style={{
            display: "none",
            width: "120px",
            height: "80px",
            objectFit: "cover",
            "@media (min-width: 768px)": {
              display: "block",
            },
          }}
        />
        <img
          src={item.extra_content?.photo_url}
          alt={item.title}
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            maxHeight: "160px",
            objectFit: "cover",
            "@media (min-width: 768px)": {
              display: "none",
            },
          }}
        />
      </a>

      {/* Content section */}
      <Flex vertical flex={1} style={{ padding: "12px 12px 12px 0" }}>
        {/* Title - responsive styling */}
        <a href={item.url} style={{ textDecoration: "none", color: "inherit" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "16px",
              lineHeight: 1.4,
              fontWeight: 500,
              marginBottom: "8px",
              "@media (min-width: 768px)": {
                fontSize: "18px",
                marginBottom: "12px",
              },
            }}>
            {item.title}
          </h2>
        </a>

        {/* Meta information */}
        <Flex gap={16} style={{ fontSize: "12px", color: "#666" }}>
          <Flex align="center" gap={4}>
            <ClockCircleOutlined style={{ marginRight: 4 }} />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {item.extra_content?.created_at}
            </Text>
          </Flex>
          <Flex align="center" gap={4}>
            <MessageOutlined style={{ color: "#666", fontSize: 14 }} />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {item.extra_content?.comment_count}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
