"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const LinkData = [
  {
    path: "/performance",
    title: "Performance",
  },
  {
    path: "/reliability",
    title: "Reliability",
  },
  {
    path: "/scale",
    title: "Scale",
  },
]

/* 鸡肋 */
const accessLink = ["/", "/performance", "/reliability", "/scale"]
export default function Header() {
  const pathname = usePathname()
  /* 404页面拒绝展示 */
  // if (!accessLink.includes(pathname)) return null
  return (
    <div className="absolute w-full z-10">
      <div className="flex justify-between container mx-auto text-white p-8 items-center">
        <Link
          className={`text-3xl font-bold ${
            pathname == "/" ? "text-purple-500" : ""
          }`}
          href="/"
        >
          Home
        </Link>
        <div className="text-xl space-x-4">
          {LinkData.map((item) => (
            <Link
              className={pathname == item.path ? "text-purple-500" : ""}
              key={item.path}
              href={item.path}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
