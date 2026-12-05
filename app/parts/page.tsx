import type { Metadata } from "next";
import Link from "next/link";
import { CompGrid } from "@/components/studio/CompGrid";
import { COMPONENTS } from "@/content/components";

export const metadata: Metadata = {
  title: "常用部件 · 前端设计小助手",
  description: `${COMPONENTS.length} 个常用 UI 部件，分 6 类：输入与表单、展示、反馈与状态、导航、浮层、数据。全部可交互，代码可直接抄。`,
};

export default function ComponentsPage() {
  return (
    <main>
      <div className="wrap">
        <div className="subhead">
          <Link href="/" className="back-pill">
            ← 返回
          </Link>
          <h1>常用部件</h1>
        </div>

        <CompGrid />

        <div style={{ height: 70 }} />
      </div>
    </main>
  );
}
