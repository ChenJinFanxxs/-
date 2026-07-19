import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-compass" aria-hidden="true">404</div>
      <p className="eyebrow">COORDINATE NOT FOUND</p>
      <h1>这条航线<br />暂时不存在。</h1>
      <p>也许是坐标写错了，或者这段记录还没有公开。</p>
      <Link className="button button-primary" href="/">回到主页 ↖</Link>
    </main>
  );
}