"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type PropsWithChildren, type ReactNode } from "react";

const links = [
  ["首页", "/"],
  ["关于", "/about/"],
  ["项目", "/projects/"],
  ["阅读", "/reading/"],
  ["生活", "/life/"],
  ["日志", "/journal/"],
];

export function SiteShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="v2-nav">
        <Link className="v2-brand" href="/" aria-label="返回小丑鱼个人网站首页">
          <span>鱼</span>
          <b>小丑鱼 / CYRUS</b>
        </Link>
        <nav className="v2-nav-links" aria-label="主导航">
          {links.map(([label, href]) => (
            <Link className={pathname === href ? "is-active" : ""} href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "关闭" : "菜单"}</span>
          <i aria-hidden="true" />
        </button>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="mobile-navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>CONTENT MAP / 019</p>
            <nav aria-label="移动端主导航">
              {links.map(([label, href], index) => (
                <Link href={href} key={href} onClick={() => setOpen(false)}>
                  <span>0{index + 1}</span>{label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function SectionMarker({ number, label, light = false }: { number: string; label: string; light?: boolean }) {
  return (
    <div className={`v2-section-marker ${light ? "is-light" : ""}`}>
      <span>{number}</span>
      <p>{label}</p>
      <i />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  meta,
  media,
  tone = "navy",
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  meta: string[];
  media?: ReactNode;
  tone?: "navy" | "ivory" | "coral";
}) {
  return (
    <header className={`archive-hero tone-${tone}`}>
      <div className="archive-hero-copy">
        <p className="archive-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="archive-intro">{intro}</p>
        <div className="archive-meta">
          {meta.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
      {media ? <div className="archive-hero-media">{media}</div> : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="v2-footer">
      <div><span>GROWTH ARCHIVE</span><b>小丑鱼 / 孙傲阳</b></div>
      <p>一个仍在尝试、行动、记录、学习和生活的年轻人。</p>
      <div className="v2-footer-links">
        <span>微信 · CyrusYang200761</span>
        <Link href="/privacy/">隐私与素材说明</Link>
        <Link href="/">返回入口</Link>
      </div>
    </footer>
  );
}
