import Header from "@/components/header"
/* 至此 index 下面的页面共享该 layout */
/* 此时在出现 404 的情况 再没有配置 not-found 的情况下 */
/* 不会再渲染 Header 直接去上层找 not-found 了 */
export default function IndexLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <Header></Header>
      {children}
    </div>
  )
}
