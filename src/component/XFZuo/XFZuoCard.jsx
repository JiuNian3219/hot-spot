import { Flex } from "antd";

export function XFZuoCard({ item = {}, style = {} }) {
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
              文章类型
              <img src={item.photo_url} alt="图片" />
            </div>
            <img src={item.icon_url} style={{ position: "absolute" }} />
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
            <Flex flex={1}>
              {item?.keywords?.map((kwd, i) => {
                <a key={kwd + i} href={kwd?.url} target="_blank">
                  <div>
                    <span>{kwd.name}主题名</span>
                  </div>
                </a>;
              })}
            </Flex>
            <Flex flex={1}>
              {item?.authors?.map((aut, i) => {
                <a key={aut + i} href={aut?.url} target="_blank">
                  <div>
                    <span>{aut.name}作者</span>
                  </div>
                </a>;
              })}

              <div>
                <span>时间{item.created_at}</span>
              </div>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
