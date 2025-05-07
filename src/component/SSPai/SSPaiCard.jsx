import { Flex, Typography } from "antd";
import {
  ClockCircleOutlined,
  LikeOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { formatNumberToWan } from "../Common/commonData";

const { Text, Title } = Typography;

export function SSPaiCard({ item = {}, style = {} }) {
  console.log("ss", item);
  return (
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
      {/* 左侧图片区域 */}
      <a
        href={item.url}
        target="_blank"
        style={{ display: "block", flexShrink: 0 }}>
        <div
          style={{
            position: "relative",
            height: "108.9px",
            width: "185.9px",
            borderRadius: 4,
            overflow: "hidden",
          }}>
          <img
            src={item.extra_content.photo_url}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {item.extra_content.corner && (
            <img
              src={item.extra_content.corner.icon_url}
              style={{
                position: "absolute",
                top: ".5rem",
                left: ".5rem",
                width: "auto",
                height: "1.5rem",
              }}
              alt="图标"
            />
          )}
        </div>
      </a>

      {/* 右侧内容区域 */}
      <Flex vertical flex={1} style={{ height: "100%" }}>
        {/* 标题 */}
        <a href={item.url} style={{ textDecoration: "none" }}>
          <Title
            level={5}
            style={{
              margin: 0,
              color: "#222",
              "&:hover": {
                color: "#1890ff",
              },
            }}>
            {item.title}
          </Title>
        </a>

        {/* 简介 */}
        <Typography.Paragraph
          ellipsis={{
            rows: item.title.length > 35 ? 1 : 2,
          }}
          style={{
            margin: "8px 0",
            color: "#666",
            fontSize: 14,
            minHeight: "2rem",
          }}>
          {item.extra_content.intro}
        </Typography.Paragraph>

        {/* 底部信息栏 */}
        <Flex
          justify="space-between"
          align="center"
          style={{ marginTop: "auto" }}>
          {/* 作者信息 */}
          <Flex align="center" gap={8}>
            <a
              href={item.extra_content.authors?.[0]?.url}
              target="_blank"
              rel="noopener noreferrer">
              <Flex align="center" gap={6}>
                <img
                  src={item.extra_content.authors?.[0]?.photo_url}
                  alt={item.extra_content.authors?.[0]?.name}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                  }}
                />
                <Text style={{ fontSize: 12 }}>
                  {item.extra_content.authors?.[0]?.name}
                </Text>
              </Flex>
            </a>
            <Text type="secondary" style={{ fontSize: 12 }}>
              <ClockCircleOutlined style={{ marginRight: 4 }} />
              {item.extra_content.created_at}
            </Text>
          </Flex>

          {/* 互动数据 */}
          <Flex gap={16}>
            <Flex align="center" gap={4}>
              <LikeOutlined style={{ color: "#666", fontSize: 14 }} />
              <Text type="secondary" style={{ fontSize: 12 }}>
                {formatNumberToWan(item.extra_content.likes)}
              </Text>
            </Flex>
            <Flex align="center" gap={4}>
              <MessageOutlined style={{ color: "#666", fontSize: 14 }} />
              <Text type="secondary" style={{ fontSize: 12 }}>
                {formatNumberToWan(item.extra_content.comment_count)}
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
