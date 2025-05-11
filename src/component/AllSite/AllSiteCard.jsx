// import { Flex } from "antd";
// import { processImageUrl } from "../Common/commonData";

// export function AllSiteCard({ item = {}, style = {} }) {
//   return (
//     <Flex
//       style={{
//         backgroundColor: "white",
//         boxShadow:
//           "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px",
//         ...style,
//       }}>
//       <div
//         style={{
//           flex: "1",
//         }}>
//         order
//       </div>
//       <Flex flex={12}>
//         <Flex flex={3} vertical={true}>
//           <a href={item.url} title={item.title}>
//             <div
//               style={{
//                 display: "none", // 使用 display: none 来隐藏
//                 md: {
//                   // 媒体查询，当屏幕宽度大于 768px 时显示
//                   display: "block",
//                 },
//               }}>
//               <h2>{item.title}标题</h2>
//             </div>
//             <div
//               style={{
//                 display: "block", // 默认显示
//                 md: {
//                   // 媒体查询，当屏幕宽度大于 768px 时隐藏
//                   display: "none",
//                 },
//               }}>
//               <h2 style={{ margin: "0" }}>{item.title}标题</h2>
//             </div>
//           </a>
//           <div
//             style={{
//               display: "block", // 默认显示
//               md: {
//                 // 媒体查询，当屏幕宽度大于 768px 时隐藏
//                 display: "none",
//               },
//             }}>
//             <p style={{ margin: 0 }}>{item.content}内容</p>
//           </div>
//           <Flex flex={1}>
//             <div>
//               <img src={processImageUrl(item.imageUrl)} alt="图片" />
//               <span>{item.site}网站</span>
//             </div>
//             <div>
//               <span>number热度</span>
//             </div>
//           </Flex>
//         </Flex>
//         <a href={item.url}>
//           <div>
//             <div
//               style={{
//                 display: "none", // 使用 display: none 来隐藏
//                 md: {
//                   // 媒体查询，当屏幕宽度大于 768px 时显示
//                   display: "block",
//                 },
//               }}>
//               <img src={item.imageUrl} alt="图片" />
//             </div>
//             <div
//               style={{
//                 display: "block", // 默认显示
//                 md: {
//                   // 媒体查询，当屏幕宽度大于 768px 时隐藏
//                   display: "none",
//                 },
//               }}>
//               <img src={item.imageUrl} alt="图片" />
//             </div>
//           </div>
//         </a>
//       </Flex>
//     </Flex>
//   );
// }
