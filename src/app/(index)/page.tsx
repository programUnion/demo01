import image from "@/assets/01.jpg"
import { Metadata } from "next"
import Content from "@/components/content"
/* 定义元数据：导航标签标题 */
/* 也可以制定一些其他信息 */
/* 这个是静态元数据 */
export const metadata: Metadata = {
  title: "Next.js",
}
export default function Home() {
  return <Content img={image} content="Welcome to our website"></Content>
}
