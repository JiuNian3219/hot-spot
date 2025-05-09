import { Flex, Image, Typography, Skeleton } from "antd";
const { Text, Title } = Typography;
import { useState, useEffect } from "react";
import styles from "./TxNewsCard.module.css";
import IconFont from "../IconFont";
import { formatNumberToWan, processImageUrl } from "../Common/commonData";
import { useUser } from "@/hook/useUser/useUser";

export function TxNewsCard({ tab = "hotSpot", item = {}, style = {} }) {
  const { openInNewWindow, listDisplay } = useUser();
  const target = openInNewWindow ? "_blank" : "_self";
  const isImageEnabled = listDisplay === 0 ? true : false;
  const [imageLoading, setImageLoading] = useState(true);
  const [showImage, setShowImage] = useState(false);

  // 响应式图片尺寸
  const imageStyle = {
    xs: { height: "108.9px", width: "185.9px" },
    md: { height: 73, width: 109 },
  };

  // 添加50ms的延迟显示效果
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 0.05 * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Flex
      vertical={false}
      style={{
        backgroundColor: "white",
        height: "8.5rem",
        padding: 16,
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      {/* 内容区域 */}
      <Flex flex={1} vertical={false}>
        {/* 图片 (响应式显示) */}
        {isImageEnabled && (
          <a href={item.url} target={target} rel="noopener noreferrer">
            {/* 图片加载动画 */}
            {imageLoading && item.extra_content?.photo_url && (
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
            {showImage && (
              <Image
                src={item.extra_content?.photo_url || null}
                alt="新闻配图"
                style={{
                  ...imageStyle.xs,
                  marginRight: "1rem",
                  display: imageLoading ? "none" : "block",
                  "@media (minWidth: 768px)": imageStyle.md,
                }}
                preview={false}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
              />
            )}
          </a>
        )}

        {/* 文字内容 */}
        <Flex
          vertical
          flex={1}
          style={{
            overflow: "hidden",
            minHeight: 120,
            width: "100%",
            "@media (minWidth: 768px)": { minHeight: 100 },
          }}>
          <Flex vertical style={{ maxHeight: "5rem" }}>
            {/* 标题 (响应式大小) */}
            <a
              className={styles["content-link"]}
              href={item.url}
              target={target}
              rel="noopener noreferrer">
              <Title
                key={item.url}
                className={styles.title}
                level={5}
                ellipsis={{ rows: 2, expandable: true }}
                style={{
                  maxWidth: item.extra_content?.photo_url ? "36rem" : "50rem",
                  margin: 0,
                  fontSize: "1rem",
                  "@media (minWidth: 768px)": {
                    fontSize: "1.1rem",
                  },
                }}>
                {item.title}
              </Title>

              {/* 简介 (仅移动端显示) */}
              <Typography.Paragraph
                type="secondary"
                ellipsis={{
                  rows: item.title.length > 35 ? 1 : 2,
                }}
                style={{
                  maxWidth: item.extra_content?.photo_url ? "36rem" : "50rem",
                  marginTop: ".5rem",
                  minHeight: "2rem",
                  marginBottom: 0,
                }}>
                {item.extra_content?.intro || item.extra_content?.answer}
              </Typography.Paragraph>
            </a>
          </Flex>

          {/* 互动数据 */}
          <Flex
            justify="space-between"
            align="flex-end"
            style={{ marginTop: ".5rem" }}>
            <Flex gap={16}>
              {tab === "hotSpot" && (
                <MetaItem
                  icon="#icon-dianzan"
                  value={item.extra_content?.hot}
                />
              )}
              <MetaItem
                icon="#icon-shoucang"
                value={item.extra_content?.likes}
              />
              <MetaItem
                icon="#icon-pinglun"
                value={item.extra_content?.comment_count}
              />
              {tab === "hotSpot" && (
                <MetaItem
                  icon="#icon-zhuanfa"
                  value={item.extra_content?.share_count}
                />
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
    <IconFont
      icon={icon}
      width={"1.5rem"}
      height={"1.5rem"}
      viewBox={"0 0 100 100"}
    />
    <Text type="secondary" style={{ fontSize: 12 }}>
      {formatNumberToWan(value) || 0}
    </Text>
  </Flex>
);
