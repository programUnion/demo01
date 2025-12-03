import image from "@/assets/04.jpg"
import Content from "@/components/content"
import { Metadata } from "next"

export const metadata:Metadata = {
  title:"Scale"
}
export default function Scale() {
  return <Content img={image} content="Scale"></Content>
}
