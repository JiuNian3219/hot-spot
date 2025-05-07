import { Flex, Image, Typography, Tag, Divider } from "antd";
const { Text, Title, Paragraph } = Typography;
import { formatNumberToWan } from "../Common/commonData";

export function ThirtySixKrCard({ item = {}, style = {}, tab = "webNews" }) {
  // 根据tab类型获取右侧显示数据
  const getRightContent = () => {
    const commonStyle = { fontSize: 12, color: "#666" };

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
          ...style,
        }}
        vertical>
        <a href={item.url} style={{ textDecoration: "none", color: "inherit" }}>
          {/* 图片区域 */}
          <div
            style={{
              position: "relative",
              // background: "#f5f5f5",
            }}>
            <Image
              src={item?.extra_content?.photo_url}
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
                src={item.icon_url}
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

          {/* 内容区域 */}
          <div style={{ padding: 12 }}>
            {/* 标题 */}
            <Title
              level={5}
              ellipsis={{ rows: 2 }}
              style={{
                margin: 0,
                fontSize: "clamp(14px, 4vw, 16px)",
                lineHeight: 1.4,
              }}>
              {item.title}
            </Title>

            {/* 简介（仅移动端显示） */}
            <Paragraph
              ellipsis={{ rows: 2 }}
              style={{
                margin: "8px 0 0",
                fontSize: 13,
                color: "#666",
                display: { xs: "block", md: "none" },
              }}>
              {item?.extra_content?.intro}
            </Paragraph>

            {/* 底部元信息 */}
            <Flex
              justify="space-between"
              align="center"
              style={{ marginTop: 12 }}
              wrap="wrap"
              gap={8}>
              <Flex gap={8} wrap="wrap" style={{ fontSize: 12 }}>
                {/* 主题标签 */}
                {tab === "webNews" && item?.extra_content?.themes?.[0] && (
                  <Tag>
                    <a
                      href={item.extra_content.themes[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "inherit" }}>
                      {item.extra_content.themes[0].name}
                    </a>
                  </Tag>
                )}

                {/* 作者信息 */}
                {item?.extra_content?.authors?.[0] && (
                  <Text type="secondary">
                    <a
                      href={item.extra_content.authors[0].url}
                      target="_blank"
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
        </a>
      </Flex>
      <Divider style={{ margin: "0" }} />
    </>
  );
}
