import { Flex, Image } from "antd";
import React from "react";
import { useState } from "react";

export function BdTieBaCard({ item = {}, style = {} }) {
  console.log(item);
  const [imageLoading, setImageLoading] = useState(true);
  // 响应式样式
  const desktopOnly = {
    display: "block",
    "@media (maxWidth: 768px)": { display: "none" },
  };
  const mobileOnly = {
    display: "none",
    "@media (maxWidth: 768px)": { display: "block" },
  };

  return (
    <Flex
      style={{
        backgroundColor: "white",
        boxShadow:
          "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        ...style,
      }}>
      <div style={{ flex: 1 }}>order</div>
      <Flex flex={16}>
        <a href={item.url}>
          {/* {item.extra_content.photo_url}
          {item.extra_content.intro} */}
          <img
            src="http://tiebapic.baidu.com/forum/whfpf%3D84%2C88%2C40%3Bq%3D90/sign=ac3f9bc8d72397ddd62ccb443fbf8a83/574e9258d109b3de558546478abf6c81800a4ce3.jpg?tbpicau=2025-05-17-05_9770cbc34bc6ed35bcf0d14f191bba42"
            referrer="no-referrer"
            alt="图片"
            style={{
              marginRight: "1rem",
              display: imageLoading ? "none" : "block",
            }}
            onLoad={() => setImageLoading(false)}
            onError={() => setImageLoading(false)}
          />
        </a>
        <Flex flex={8} vertical>
          <a href={item.url} title={item.title}>
            <h2 style={{ ...desktopOnly, margin: 0 }}>{item.title}</h2>
            <h2 style={{ ...mobileOnly, margin: 0 }}>{item.title}</h2>
          </a>
          <div
            style={{
              margin: 0,
              textOverflow: "ellipsis",
            }}>
            {item.extra_content.intro}
          </div>
        </Flex>
        <Flex vertical>
          <span>{item.extra_content.hot}</span>
          <span>热度</span>
        </Flex>
      </Flex>
    </Flex>
  );
}
