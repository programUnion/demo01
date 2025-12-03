import image from "@/assets/02.jpg"
import Content from "@/components/content"

import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Reliability",
}
export default function Reliability() {
  return <Content img={image} content="Reliability"></Content>
}
