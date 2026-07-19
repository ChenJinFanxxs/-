import Link from "next/link";
import { SiteFooter, SiteShell } from "@/src/components/v2-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <main className="not-found-v2">
        <span>404 / OFF ROUTE</span><b>404</b><h1>这条航线暂时不存在。</h1><p>也许页面换了坐标，回到入口继续探索。</p><Link className="v2-button is-coral" href="/">返回首页 <span>↖</span></Link>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}