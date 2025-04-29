import { Flex } from "antd";

export function DyCard({ item = {}, style = {} }) {
  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      <div
        style={{
          flex: "1",
        }}>
        order
      </div>
      <Flex flex={12}>
        <a href={item.url}>
          <div>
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
          </div>
        </a>
        <Flex flex={3} vertical={true}>
          <Flex
            style={{
              display: "none", // 使用 display: none 来隐藏
              md: {
                // 媒体查询，当屏幕宽度大于 768px 时显示
                display: "flex",
              },
            }}>
            <a href={item.url} title={item.title}>
              <h2>{item.title}标题</h2>
            </a>
            <h2
              style={{
                margin: "0",
                backgroundColor: "red",
                borderRadius: "0.5rem",
              }}>
              {item.label}label
            </h2>
          </Flex>
          <Flex
            style={{
              display: "flex", // 默认显示
              justifyContent: "start",
              alignItems: "center",
              md: {
                // 媒体查询，当屏幕宽度大于 768px 时隐藏
                display: "none",
              },
            }}>
            <a href={item.url} title={item.title}>
              <h2>{item.title}标题</h2>
            </a>
            <h2
              style={{
                margin: "0",
                backgroundColor: "red",
                borderRadius: "0.5rem",
              }}>
              {item.label}label
            </h2>
          </Flex>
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
        </Flex>
        <Flex vertical={true}>
          <span>{item.hot}</span>
          <span>热度</span>
        </Flex>
      </Flex>
    </Flex>
  );
}
