import { Flex, Typography, Skeleton, Image } from "antd";
import { ClockCircleOutlined, MessageOutlined } from "@ant-design/icons";
import { processImageUrl, formatNumberToWan } from "../Common/commonData";
import { useState, useEffect } from "react";
export function ITHomeCard({ item = {}, style = {} }) {
  const { Text } = Typography;
  const [imageLoading, setImageLoading] = useState(true);
  const [showImage, setShowImage] = useState(false);

  // 添加50ms的图片加载延迟显示效果
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 0.05 * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        borderRadius: "8px",
        overflow: "hidden",
        padding: 8,
        ...style,
      }}
      gap={16}>
      {/* Image section - responsive display */}
      <a href={item.url}>
        {imageLoading && item.extra_content?.photo_url && (
          <Skeleton.Avatar
            active
            style={{
              height: "108.9px",
              width: "185.9px",
              marginRight: "1rem",
            }}
            shape="square"
          />
        )}
        {showImage && (
          <Image
            src={processImageUrl(item.extra_content?.photo_url)}
            alt={item.title}
            style={{
              height: "108.9px",
              width: "185.9px",
              borderRadius: "4px",
              maxHeight: "160px",
              objectFit: "cover",
              display: imageLoading ? "none" : "block",
              transition: "opacity 0.3s ease-in-out", // 添加平滑过渡效果
              opacity: imageLoading ? 0 : 1,
            }}
            preview={false}
            onLoad={() => setImageLoading(false)}
            onError={() => setImageLoading(false)}
          />
        )}
      </a>

      {/* Content section */}
      <Flex
        vertical
        justify="space-between"
        flex={1}
        style={{ padding: "12px 12px 12px 0" }}>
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
              {formatNumberToWan(item.extra_content?.comment_count)}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
