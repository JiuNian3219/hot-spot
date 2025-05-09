import { Divider, Flex, Tag, Typography } from "antd";
import { formatNumberToWan } from "../Common/commonData";
import styles from "./ThirtySixKrCard.module.css";
import { useUser } from "@/hook/useUser/useUser";
const { Text, Title, Paragraph } = Typography;

export function ThirtySixKrCard({ item = {}, style = {}, tab = "webNews" }) {
  const { openInNewWindow } = useUser();
  const target = openInNewWindow ? "_blank" : "_self";
  // 根据tab类型获取右侧显示数据
  const getRightContent = () => {
    const commonStyle = { margin: 0, fontSize: 12, color: "#666" };

    switch (tab) {
      case "webNews":
        return (
          <Flex align="center" gap={4}>
            <Text type="secondary" style={commonStyle}>
              {item?.extra_content?.created_at}
            </Text>
          </Flex>
        );
      case "hotRenQi":
        return (
          <Flex align="center" gap={4}>
            <Text strong style={{ color: "#ff4d4f" }}>
              {formatNumberToWan(item.extra_content?.hot)}
            </Text>
            <Text type="secondary" style={commonStyle}>
              热度
            </Text>
          </Flex>
        );
      case "hotZongHe":
      case "hotShouCang":
        return (
          <Flex align="center" gap={4}>
            <Text strong style={{ color: "#ff4d4f" }}>
              {formatNumberToWan(item?.extra_content?.bookmarks)}
            </Text>
            <Text type="secondary" style={commonStyle}>
              收藏
            </Text>
          </Flex>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Flex
        style={{
          backgroundColor: "white",
          boxShadow: "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px",
          overflow: "hidden",
          padding: "12px",
          ...style,
        }}
        vertical>
        {/* <a
          href={item.url}
          target={target}
          style={{ textDecoration: "none", color: "inherit" }}
          >
       
          <div
            style={{
              position: "relative",
              margin: 0,
              background: "#f5f5f5",
            }}>
            <Image
              src={processImageUrl(item?.extra_content?.photo_url)}
              alt={item.title}
              preview={false}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            {tab === "webNews" && item.icon_url && (
              <img
                src={processImageUrl(item.icon_url) || null}
                style={{
                  position: "absolute",
                  bottom: 8,
                  right: 8,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  border: "1px solid #fff",
                }}
                alt="来源图标"
              />
            )}
          </div>
        </a> */}

        {/* 内容区域 */}
        <div>
          <a className={styles["content-link"]} target={target} href={item.url}>
            {/* 标题 */}
            <Title
              key={item.url}
              level={5}
              ellipsis={{ rows: 2 }}
              className={styles["title"]}>
              {item.title}
            </Title>

            {/* 简介 */}
            <Paragraph
              ellipsis={{ rows: 2 }}
              style={{
                margin: 0,
                fontSize: 13,
                color: "#666",
              }}>
              {item?.extra_content?.intro}
            </Paragraph>
          </a>
          {/* 底部元信息 */}
          <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
            <Flex gap={8} wrap="wrap" style={{ margin: 0, fontSize: 12 }}>
              {/* 主题标签 */}
              {tab === "webNews" && item?.extra_content?.themes?.[0] && (
                <Tag>
                  <a
                    href={item.extra_content.themes[0].url}
                    target={target}
                    rel="noopener noreferrer"
                    style={{ color: "inherit" }}>
                    {item.extra_content.themes[0].name}
                  </a>
                </Tag>
              )}

              {/* 作者信息 */}
              {item?.extra_content?.authors?.[0] && (
                <Text style={{ margin: 0 }} type="secondary">
                  <a
                    href={item.extra_content.authors[0].url}
                    target={target}
                    rel="noopener noreferrer"
                    style={{ color: "inherit" }}>
                    作者: {item.extra_content.authors[0].name}
                  </a>
                </Text>
              )}
            </Flex>

            {/* 右侧数据 */}
            {getRightContent()}
          </Flex>
        </div>
      </Flex>
      <Divider style={{ margin: "0" }} />
    </>
  );
}
