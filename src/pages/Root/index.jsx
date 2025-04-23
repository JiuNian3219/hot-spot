import { Link, Outlet } from "react-router";

export default function Root() {
  return (
    <div>
      <div
        style={{
          width: "100vw",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#3498db",
          height: "40px",
          position: "sticky",
        }}>
        <Link to={"/child"}>子页面</Link>
      </div>
      <Outlet />
    </div>
  );
}
