import { Flex, Typography } from "antd";
import { FireOutlined } from "@ant-design/icons";
import { getOrderIcon } from "../Common/commonData";

const { Text, Title } = Typography;

export function DCDiCard({ item = {}, style = {} }) {
  return (
    <a href={item.url} style={{ textDecoration: "none" }}>
      <Flex
        style={{
          backgroundColor: "white",
          borderRadius: 8,
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          padding: 16,
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transform: "translateY(-2px)",
          },
          ...style,
        }}
        gap={16}
        align="flex-start">
        {/* 左侧序号 */}
        <Flex
          justify="center"
          align="center"
          style={{
            width: 24,
            height: 24,
            backgroundColor: "#f0f2f5",
            borderRadius: 4,
            color: "#666",
            fontWeight: "bold",
            flexShrink: 0,
          }}>
          {getOrderIcon(item.order)}
        </Flex>

        {/* 标题和热度 */}
        <Flex justify="space-between" align="flex-start">
          <Title
            level={5}
            style={{
              margin: 0,
              color: "#222",
            }}>
            {item.title}
          </Title>
        </Flex>
      </Flex>
    </a>
  );
}
