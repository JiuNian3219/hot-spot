import { Flex } from "antd";

export function TxNewsCard({ tab = "hotSpot", item = {}, style = {} }) {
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
        <a href={item.link}>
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
            <p style={{ margin: 0 }}>{item.intro || item.answer}内容</p>
          </div>
          <Flex flex={1} alignItems="spaceBetween">
            <Flex>
              {tab === "hotSpot" && (
                <div>
                  {/* <img src={item.imageUrl} alt="图片" /> */}
                  <span>{item.hot}热度</span>
                </div>
              )}
              <div>
                {/* <img src={item.imageUrl} alt="图片" /> */}
                <span>{item.likes}点赞</span>
              </div>
              <div>
                {/* <img src={item.imageUrl} alt="图片" /> */}
                <span>{item.comment_count}评论数</span>
              </div>
              {tab === "hotSpot" && (
                <div>
                  {/* <img src={item.imageUrl} alt="图片" /> */}
                  <span>{item.share_count}转发数</span>
                </div>
              )}
            </Flex>
            {tab === "hotSpot" ? (
              <div>
                <a href={item.authors[0].url}>
                  <span>{item.name}</span>
                </a>
                <div>{item.created_at}</div>
              </div>
            ) : (
              <div>{item.answerer}</div>
            )}
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
