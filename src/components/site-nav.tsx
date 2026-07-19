import Link from "next/link";

const links = [
  ["关于", "/#about"],
  ["时间线", "/#timeline"],
  ["项目", "/#projects"],
  ["生活", "/#life"],
  ["神舟", "/projects/shenzhou/"],
];

export function SiteNav() {
  return (
    <header className="site-nav">
      <Link className="brand" href="/" aria-label="返回小丑鱼个人主页">
        <span className="brand-mark">鱼</span>
        <span>小丑鱼 / CYRUS</span>
      </Link>
      <nav aria-label="主导航">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}