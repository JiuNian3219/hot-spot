import { Flex } from "antd";

// TODO 时间和评论数icon
export function ITHomeCard({ item = {}, style = {} }) {
  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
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
            <img src={item.photo_url} alt="图片" />
          </div>
          <div
            style={{
              display: "block", // 默认显示
              md: {
                // 媒体查询，当屏幕宽度大于 768px 时隐藏
                display: "none",
              },
            }}>
            <img src={item.photo_url} alt="图片" />
          </div>
        </div>
      </a>
      <Flex flex={12}>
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
          <Flex flex={1}>
            <div>
              {/* <img src="" alt="图片" /> */}
              <span>{item.created_at}创建时间</span>
            </div>
            <div>
              {/* <img src="" alt="图片" /> */}
              <span>{item.comment_count}评论数</span>
            </div>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
