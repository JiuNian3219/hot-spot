import {
  ClockCircleOutlined,
  MessageOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Flex, Skeleton, Typography } from "antd";
import { useEffect, useState } from "react";
import { formatNumberToWan, processImageUrl } from "../Common/commonData";
import styles from "./SSPaiCard.module.css";
import { useUser } from "@/hook/useUser/useUser";

const { Text, Title } = Typography;

export function SSPaiCard({ item = {}, style = {} }) {
  const { openInNewWindow, listDisplay } = useUser();
  const target = openInNewWindow ? "_blank" : "_self";
  const isImageEnabled = listDisplay === 0 ? true : false;
  const [imageLoading, setImageLoading] = useState(true);
  const [showImage, setShowImage] = useState(false);

  // 添加50ms的最低加载延迟防止闪烁
  useEffect(() => {
    const timer = setTimeout(() => setShowImage(true), 0.05 * 1000);
    return () => clearTimeout(timer);
  });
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
      {isImageEnabled && (
        <a
          href={item.url}
          target={target}
          style={{ display: "block", flexShrink: 0 }}>
          {showImage && item.extra_content?.photo_url && (
            <div
              style={{
                position: "relative",
                height: "108.9px",
                width: "185.9px",
                borderRadius: 4,
                overflow: "hidden",
                display: imageLoading ? "none" : "block",
              }}>
              <img
                src={processImageUrl(item.extra_content?.photo_url) || null}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                preview={false}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
              />
              {item.extra_content.corner && (
                <img
                  src={
                    processImageUrl(item.extra_content.corner?.icon_url) || null
                  }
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
          )}

          {imageLoading && (
            <Skeleton.Avatar
              active
              style={{
                height: "108.9px",
                width: "185.9px",
                background: "#f0f0f0",
                borderRadius: 4,
              }}
              shape="square"
            />
          )}
        </a>
      )}

      {/* 右侧内容区域 */}
      <Flex vertical flex={1} style={{ height: "100%" }}>
        {/* 标题 */}
        <a
          target={target}
          className={styles["content-link"]}
          href={item.url}
          style={{ textDecoration: "none" }}>
          <Title
            key={item.url}
            className={styles.title}
            level={5}
            style={{
              margin: 0,
              color: "#222",
            }}>
            {item.title}
          </Title>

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
              maxWidth: item.extra_content?.photo_url ? "35rem" : "48m",
            }}>
            {item.extra_content.intro}
          </Typography.Paragraph>
        </a>

        {/* 底部信息栏 */}
        <Flex
          justify="space-between"
          align="center"
          style={{ marginTop: "auto" }}>
          {/* 作者信息 */}
          <Flex align="center" gap={8}>
            <a
              href={item.extra_content.authors?.[0]?.url}
              target={target}
              rel="noopener noreferrer">
              <Flex align="center" gap={6}>
                {isImageEnabled && (
                  <img
                    src={
                      processImageUrl(
                        item.extra_content.authors?.[0]?.photo_url
                      ) || null
                    }
                    alt={item.extra_content.authors?.[0]?.name}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                    }}
                  />
                )}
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
              <ThunderboltOutlined style={{ color: "#666", fontSize: 14 }} />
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
