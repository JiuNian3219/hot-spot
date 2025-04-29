import { Flex } from "antd";

export function ThirtySixKrCard({ item = {}, style = {}, tab = "webNews" }) {
  const getOrderDataByTab = () => {
    switch (tab) {
      case "webNews":
        return (
          <div>
            <img />
            <span>时间{item.created_at}</span>
          </div>
        );
      case "hotRenQi":
        return (
          <div>
            <img />
            <span>{item.hot}热度</span>
          </div>
        );
      case "hotZongHe":
      case "hotShouCang":
        return (
          <div>
            <img />
            <span>{item.bookmarks}收藏</span>
          </div>
        );
      default:
        return;
    }
  };

  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      <Flex flex={12}>
        <a href={item.url}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                display: "none", // 使用 display: none 来隐藏
                md: {
                  // 媒体查询，当屏幕宽度大于 768px 时显示
                  display: "block",
                },
              }}>
              <img src={item.imageUrl} alt="图片" />
            </div>
            <div
              style={{
                display: "block", // 默认显示
                md: {
                  // 媒体查询，当屏幕宽度大于 768px 时隐藏
                  display: "none",
                },
              }}>
              <img src={item.imageUrl} alt="图片" />
            </div>
            {tab === "webNews" && (
              <img src={item.icon_url} style={{ position: "absolute" }} />
            )}
          </div>
        </a>
        <Flex flex={3} vertical={true}>
          <a href={item.url} title={item.title}>
            <div
              style={{
                display: "none", // 使用 display: none 来隐藏
                md: {
                  // 媒体查询，当屏幕宽度大于 768px 时显示
                  display: "block",
                },
              }}>
              <h2>{item.title}标题</h2>
            </div>
            <div
              style={{
                display: "block", // 默认显示
                md: {
                  // 媒体查询，当屏幕宽度大于 768px 时隐藏
                  display: "none",
                },
              }}>
              <h2 style={{ margin: "0" }}>{item.title}标题</h2>
            </div>
          </a>
          <div
            style={{
              display: "block", // 默认显示
              md: {
                // 媒体查询，当屏幕宽度大于 768px 时隐藏
                display: "none",
              },
            }}>
            <p style={{ margin: 0 }}>{item.intro}内容</p>
          </div>
          <Flex flex={1} justify="space-between">
            <Flex>
              {/* // TODO 需要更正 */}

              {tab === "webNews" && (
                <a href={item?.themes?.[0]?.["url"]} target="_blank">
                  <span>来自主题：{item?.themes?.[0]?.["name"]}</span>
                  <span
                    style={{
                      display: "inline-block",
                      width: "3em",
                      textAlign: "center",
                    }}>
                    |
                  </span>
                </a>
              )}
              <a href={item?.authors?.[0]?.["url"]} target="_blank">
                <span>作者：{item?.authors?.[0]?.["name"]}</span>
              </a>
            </Flex>
            <Flex>{getOrderDataByTab()}</Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
