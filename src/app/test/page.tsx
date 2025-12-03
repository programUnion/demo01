import { notFound } from "next/navigation"
import React from "react"

export default function Test() {
  /* 当你手动触发的时候 如果当前页面没有配置 not-found 会往上去找 然后触发*/
  // notFound()
  return <div>我是Test页面</div>
}
