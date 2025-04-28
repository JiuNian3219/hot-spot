import { Flex } from "antd";

export function ZhiHuCard({ item = {}, style = {} }) {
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
        <Flex flex={3} vertical={true}>
          <a href={item.link} title={item.title}>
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
            <p style={{ margin: 0 }}>{item.intro}前言</p>
          </div>
          <Flex flex={1}>
            <div>
              火焰图标
              <img src={item.imageUrl} alt="图片" />
            </div>
            <div>
              <span>number热度</span>
            </div>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
