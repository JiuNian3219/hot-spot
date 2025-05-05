import { Flex, Image, Typography, Skeleton } from "antd";
const { Text, Title } = Typography;
import IconFont from "../IconFont";
import React from "react";

export function TxNewsCard({ tab = "hotSpot", item = {}, style = {} }) {
  const [imageLoading, setImageLoading] = React.useState(true);

  // 响应式图片尺寸
  const imageStyle = {
    xs: { height: "108.9px", width: "185.9px" },
    md: { height: 73, width: 109 },
  };

  // 响应式布局配置
  const responsiveProps = {
    vertical: false,
  };

  return (
    <Flex
      vertical={false}
      style={{
        backgroundColor: "white",
        height: "8.5rem",
        padding: 16,
        borderRadius: 8,
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      {/* 内容区域 */}
      <Flex flex={1} {...responsiveProps}>
        {/* 图片 (响应式显示) */}
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          {item.extra_content?.photo_url ? (
            <>
              {/* 图片加载动画 */}
              {imageLoading && (
                <Skeleton.Avatar
                  active
                  style={{
                    ...imageStyle.xs,
                    marginRight: "1rem",
                    minWidth: imageStyle.xs.width,
                  }}
                  shape="square"
                />
              )}
              {/* 实际图片 */}
              <Image
                src={item.extra_content?.photo_url}
                alt="新闻配图"
                style={{
                  ...imageStyle.xs,
                  marginRight: "1rem",
                  display: imageLoading ? "none" : "block",
                  "@media (min-width: 768px)": imageStyle.md,
                }}
                preview={false}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
              />
            </>
          ) : (
            <IconFont
              icon={"#icon-zhaobudaotupian"}
              className={"icon-zhaobudaotupian"}
              height={"108.9px"}
              width={"185.9px"}
              viewBox={"0 0 185.9 108.9"}
              style={{
                marginRight: "1rem",
              }}
            />
          )}
        </a>

        {/* 文字内容 */}
        <Flex
          vertical
          flex={1}
          style={{
            overflow: "hidden",
            minHeight: 120,
            width: "100%",
            "@media (min-width: 768px)": { minHeight: 100 },
          }}>
          <Flex vertical style={{ minHeight: "5rem", maxHeight: "5rem" }}>
            {/* 标题 (响应式大小) */}
            <Title
              level={5}
              ellipsis={{ rows: 2, expandable: true }}
              style={{
                maxWidth: "36rem",
                margin: 0,
                fontSize: "1rem",
                "@media (min-width: 768px)": {
                  fontSize: "1.1rem",
                },
              }}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>
            </Title>

            {/* 简介 (仅移动端显示) */}
            <Typography.Paragraph
              type="secondary"
              ellipsis={{
                rows: item.title.length > 35 ? 1 : 2,
              }}
              style={{
                maxWidth: "36rem",
                marginTop: ".5rem",
                minHeight: "2rem",
                marginBottom: 0,
              }}>
              {item.extra_content?.intro || item.extra_content?.answer}
            </Typography.Paragraph>
          </Flex>

          {/* 互动数据 */}
          <Flex
            justify="space-between"
            align="flex-end"
            style={{ marginTop: ".5rem" }}>
            <Flex gap={16}>
              {tab === "hotSpot" && (
                <MetaItem icon="🔥" value={item.extra_content?.hot} />
              )}
              <MetaItem icon="👍" value={item.extra_content?.likes} />
              <MetaItem icon="💬" value={item.extra_content?.comment_count} />
              {tab === "hotSpot" && (
                <MetaItem icon="↗️" value={item.extra_content?.share_count} />
              )}
            </Flex>

            {/* 作者/回答者 */}
            <Text type="secondary" style={{ fontSize: 12 }}>
              {tab === "hotSpot"
                ? item.extra_content?.authors?.[0]?.name
                : item.extra_content?.answerer}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}

// 辅助组件 - 元信息项
const MetaItem = ({ icon, value }) => (
  <Flex gap={4} align="center">
    <span>{icon}</span>
    <Text type="secondary" style={{ fontSize: 12 }}>
      {value || 0}
    </Text>
  </Flex>
);
