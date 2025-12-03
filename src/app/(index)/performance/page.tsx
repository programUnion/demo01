import image from "@/assets/03.jpg"
import Content from "@/components/content"
import { Metadata } from "next"

export const metadata:Metadata = {
  title:"Performance"
}
export default function Performance() {
  return <Content img={image} content="Professional Cloud Hosting"></Content>
}
