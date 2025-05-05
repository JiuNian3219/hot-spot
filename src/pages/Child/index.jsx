// import { getSome } from "@/servers/child";
export default function Child() {
  const getSomeThing = async () => {
    try {
      const response = await getSome();
      console.log(response);
    } catch (error) {
      console.error("请求失败", error);
    }
  };
  return (
    <div>
      <header>子页面</header>
      <section>
        {/* <button onClick={getSomeThing}>get SomeThing</button> */}
      </section>
    </div>
  );
}
