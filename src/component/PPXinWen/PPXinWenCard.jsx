import { Flex } from "antd";

export function PPXinWenCard({ item = {}, style = {} }) {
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
            <Flex>
              {/* // TODO 需要更正 */}
              <div>
                <span>时间{item.created_at}</span>
                <span> · </span>
              </div>
              <div>
                <span>点赞{item.likes}</span>
                <span> · </span>
              </div>
              <div>
                <span>评论{item.comment_count}</span>
              </div>
            </Flex>
            <Flex style={{ overflow: "hidden", width: "5rem" }}>
              {item?.keywords?.map((k) => {
                <a key={k + "keywords"} href={k.url} target="_blank">
                  <div>
                    <span>#</span>
                    <span>{k.name}</span>
                  </div>
                </a>;
              })}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
