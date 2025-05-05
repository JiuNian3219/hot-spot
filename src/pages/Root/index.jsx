import React from "react";
import { Breadcrumb, Layout, Menu, theme, Flex } from "antd";
// import message from "@/store/modules/messageStore";
import { Outlet } from "react-router";
import { items } from "./RootData";
import IconFont from "@/component/IconFont";
const { Header, Content, Footer } = Layout;

export default function Root() {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout>
      <Header
        style={{
          backgroundColor: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1rem",
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
        }}>
        <IconFont
          icon={"#icon-S"}
          className={"icon-S"}
          width={"1.5rem"}
          height={"1.5rem"}
          viewBox={"0 0 100 100"}
        />
        <Menu
          theme="light"
          mode="horizontal"
          defaultSelectedKeys={["comprehensive"]}
          items={items}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        />
      </Header>
      <Content
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "start",
          padding: "0 48px",
          minHeight: "60rem",
        }}>
        {/* <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "600px",
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}> */}
        {/* <button onClick={() => message.success("hello")}></button> */}
        <Outlet />
        {/* </div> */}
      </Content>
      <Footer style={{ textAlign: "center" }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED
      </Footer>
    </Layout>
  );
}
