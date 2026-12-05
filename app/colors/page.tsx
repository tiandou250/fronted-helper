import type { Metadata } from "next";
import Link from "next/link";
import { ColorGrid } from "@/components/studio/ColorGrid";
import { PALETTES, TOTAL_SHADES } from "@/content/palettes";

export const metadata: Metadata = {
  title: "配色工具 · 前端设计小助手",
  description: `${PALETTES.length} 个色系 × 11 级色阶，共 ${TOTAL_SHADES} 个色值。点任意色块复制 HEX。`,
};

export default function ColorsPage() {
  return (
    <main>
      <div className="wrap">
        <div className="subhead">
          <Link href="/" className="back-pill">
            ← 返回
          </Link>
          <h1>配色工具</h1>

        </div>

        <ColorGrid />

        <div style={{ height: 70 }} />
      </div>
    </main>
  );
}
