import { Flex, Image, Typography } from "antd";
import React from "react";
import { useState } from "react";
import { processImageUrl } from "../Common/commonData";
import "./BdTieBaCard.css";
import { formatNumberToWan } from "../Common/commonData";
const { Text, Title } = Typography;

export function BdTieBaCard({ item = {}, style = {} }) {
  const [imageLoading, setImageLoading] = useState(true);

  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        borderRadius: 8,
        padding: 8,

        ...style,
      }}
      gap={16}
      align="flex-start">
      <Flex flex={1} gap={12}>
        <a href={item.url} style={{ flexShrink: 0 }}>
          <div
            style={{
              position: "relative",
            }}>
            <Image
              src={processImageUrl(item?.extra_content?.photo_url)}
              alt="帖子图片"
              style={{
                height: "84px",
                width: "88px",
                objectFit: "cover",
                borderRadius: 4,
                display: imageLoading ? "none" : "block",
              }}
              preview={false}
              onLoad={() => setImageLoading(false)}
              onError={() => setImageLoading(false)}
            />
            <Text className={`order order-${item.order}`} d strong>
              {item.order}
            </Text>
          </div>
          {imageLoading && (
            <div
              style={{
                height: "84px",
                width: "88px",
                background: "#f0f0f0",
                borderRadius: 4,
              }}
            />
          )}
        </a>

        <Flex vertical style={{ flex: 1, minWidth: 0 }}>
          <a href={item.url} style={{ textDecoration: "none" }}>
            <Title
              level={5}
              ellipsis={{ rows: 2 }}
              style={{ margin: 0, lineHeight: 1.3 }}>
              {item.title}
            </Title>
          </a>

          <Typography.Paragraph
            type="secondary"
            ellipsis={{ rows: 2 }}
            style={{ marginTop: 4, fontSize: 13, maxWidth: "40rem" }}>
            {item.extra_content.intro}
          </Typography.Paragraph>
        </Flex>

        <Flex vertical justify="center" align="center" style={{ minWidth: 60 }}>
          <Text strong>{formatNumberToWan(item.extra_content.hot)}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            热度
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
}
