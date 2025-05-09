import { Flex, Image, Skeleton, Typography } from "antd";
import { useEffect, useState } from "react";
import { formatNumberToWan, processImageUrl } from "../Common/commonData";
import styles from "./PPXinWenCard.module.css";
import { useUser } from "@/hook/useUser/useUser";

const { Text, Title } = Typography;

export function PPXinWenCard({ item = {}, style = {} }) {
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
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        borderRadius: 8,
        padding: 12,
        ...style,
      }}>
      <Flex gap={12} style={{ width: "100%" }}>
        {/* 图片部分 */}
        {isImageEnabled && (
          <a href={item.url} target={target} style={{ flexShrink: 0 }}>
            {showImage && item.extra_content?.photo_url && (
              <div
                style={{
                  position: "relative",
                  display: imageLoading ? "none" : "block",
                }}>
                <Image
                  src={processImageUrl(item?.extra_content?.photo_url)}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxWidth: 186,
                    aspectRatio: "16/9",
                    borderRadius: 4,
                  }}
                  preview={false}
                  alt="新闻图片"
                  onLoad={() => setImageLoading(false)}
                  onError={() => setImageLoading(false)}
                />
                {item.icon_url && (
                  <img
                    src={processImageUrl(item.icon_url)}
                    style={{
                      position: "absolute",
                      bottom: 8,
                      right: 8,
                      width: 24,
                      height: 24,
                    }}
                    alt="来源图标"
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

        {/* 内容部分 */}
        <Flex justify="space-between" vertical style={{ flex: 1, minWidth: 0 }}>
          {/* 标题 */}
          <a
            href={item.url}
            className={styles["title-link"]}
            target={target}
            style={{ textDecoration: "none" }}>
            <Title
              level={5}
              ellipsis={{ rows: 2 }}
              className={styles.title}
              style={{
                margin: 0,
                fontSize: "clamp(14px, 4vw, 16px)", // 响应式字体大小
              }}>
              {item.title}
            </Title>
          </a>

          {/* 元信息 */}
          <Flex
            justify="space-between"
            align="flex-end"
            style={{ marginTop: 8 }}
            wrap="wrap"
            gap={8}>
            {/* 日期和互动数据 */}
            <Flex gap={8} style={{ color: "#666", fontSize: 12 }}>
              <Text type="secondary">{item.extra_content.created_at}</Text>
              <Text type="secondary">·</Text>
              <Text type="secondary">
                {formatNumberToWan(item.extra_content.likes)}点赞
              </Text>
              <Text type="secondary">·</Text>
              <Text type="secondary">
                {formatNumberToWan(item.extra_content.comment_count)}评论
              </Text>
            </Flex>

            {/* 关键词标签 */}
            <Flex gap={8} wrap="wrap" style={{ maxWidth: "100%" }}>
              {item.extra_content.keywords?.map((k, i) => (
                <a
                  key={i + "keywords"}
                  href={k.url}
                  target={target}
                  rel="noopener noreferrer"
                  style={{
                    color: "#1677ff",
                    fontSize: 12,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}>
                  #{k.name}
                </a>
              ))}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
