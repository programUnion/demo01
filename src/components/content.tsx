import Image, { StaticImageData } from "next/image"

interface IProps {
  img: StaticImageData
  content: string
}
export default function Content(props: IProps) {
  const { img, content } = props
  return (
    <div className="h-screen relative">
      <div className="absolute inset-0 -z-10">
        <Image
          src={img}
          alt=""
          fill
          style={{
            objectFit: "cover",
          }}
        />
        {/* 遮盖在图片上的渐变 */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950"></div>
      </div>
      <div className="flex justify-center pt-48">
        <h1 className="text-white text-6xl">{content}</h1>
      </div>
    </div>
  )
}
