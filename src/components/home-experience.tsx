"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { identityWords, featuredProjects, personalMap } from "@/src/data/v2";
import { timeline } from "@/src/data/timeline";
import { withBasePath } from "@/src/lib/paths";
import { ImageReveal, Reveal } from "./v2-motion";
import { SectionMarker, SiteFooter, SiteShell } from "./v2-shell";

const lifePreview = [
  ["/media/v2/books-stack.webp", "摊开的书和阅读笔记"],
  ["/media/v2/campus-departure.webp", "拉着行李走出校园"],
  ["/media/v2/conference-pass.webp", "心理学会议现场记录"],
  ["/media/v2/toast-hands.webp", "与朋友举杯的生活瞬间"],
  ["/media/approved/birthday-cake-pink.webp", "告别十八岁的粉色生日蛋糕"],
  ["/media/approved/train-reading.webp", "火车上的阅读时刻"],
  ["/media/approved/portrait-cyrus.webp", "十八岁的海边坐标"],
  ["/media/v2/editing-studio.webp", "内容创作工作台"],
] as const;

export function HomeExperience() {
  const root = useRef<HTMLDivElement>(null);
  const horizontal = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [activeMap, setActiveMap] = useState(personalMap[0].id);
  const activeMapItem = personalMap.find((item) => item.id === activeMap) ?? personalMap[0];

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function initMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const media = gsap.matchMedia();

        media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.from(".home-hero-line > span", {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.11,
            ease: "power4.out",
          });
          gsap.fromTo(
            ".home-hero-primary img",
            { scale: 1.16, filter: "blur(12px)" },
            { scale: 1, filter: "blur(0px)", duration: 1.45, ease: "power3.out" },
          );
          gsap.from(".hero-satellite", {
            opacity: 0,
            y: 50,
            rotate: (index) => index % 2 ? 6 : -6,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.35,
            ease: "power3.out",
          });
          gsap.fromTo(
            ".hero-route path",
            { strokeDasharray: 420, strokeDashoffset: 420 },
            { strokeDashoffset: 0, duration: 1.6, delay: 0.25, ease: "power2.inOut" },
          );
          gsap.to(".home-hero-title", {
            scale: 0.76,
            xPercent: -7,
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: ".home-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
          gsap.utils.toArray<HTMLElement>(".hero-satellite").forEach((item, index) => {
            gsap.to(item, {
              y: index % 2 ? -80 : 90,
              scrollTrigger: {
                trigger: ".home-hero",
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            });
          });

          if (horizontal.current && track.current) {
            const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
            gsap.to(track.current, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: horizontal.current,
                start: "top top",
                end: () => `+=${distance() + window.innerHeight * 0.65}`,
                pin: true,
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            });
          }
        });

        cleanup = () => {
          media.revert();
          context.revert();
        };
      }, root);
    }

    void initMotion();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <SiteShell>
      <div ref={root}>
        <main>
          <section className="home-hero" aria-labelledby="home-title">
            <div className="home-hero-copy">
              <p className="home-hero-kicker">GROWTH ARCHIVE · CYRUS SUN · 019</p>
              <h1 className="home-hero-title" id="home-title">
                <span className="home-hero-line"><span>小丑鱼，</span></span>
                <span className="home-hero-line is-outline"><span>已在路上。</span></span>
              </h1>
              <div className="home-hero-intro">
                <p>我不知道将去何方，但我已在路上。</p>
                <p>我是小丑鱼，孙傲阳。一个把项目、阅读、运动与真实生活都当作成长现场的十九岁大学生。</p>
              </div>
              <div className="home-hero-actions">
                <Link className="v2-button is-coral" href="/about/">进入我的档案 <span>↘</span></Link>
                <Link className="v2-text-link" href="/projects/">查看实践项目 <span>→</span></Link>
              </div>
            </div>

            <div className="home-hero-collage" aria-label="成长档案影像">
              <figure className="home-hero-primary">
                <Image
                  src={withBasePath("/media/v2/portrait-window.webp")}
                  alt="小丑鱼站在海边窗前的个人影像"
                  width={1260}
                  height={1680}
                  priority
                  sizes="(max-width: 900px) 90vw, 38vw"
                  unoptimized
                />
                <figcaption><span>FRAME / 05.16</span><b>十八岁的海边坐标</b></figcaption>
              </figure>
              <figure className="hero-satellite satellite-books">
                <Image src={withBasePath("/media/v2/books-stack.webp")} alt="一摞阅读中的书" width={1260} height={1680} unoptimized />
              </figure>
              <figure className="hero-satellite satellite-data">
                <Image src={withBasePath("/media/v2/xianyu-data-week.webp")} alt="闲鱼项目七天数据截图" width={1260} height={1680} unoptimized />
              </figure>
              <figure className="hero-satellite satellite-life">
                <Image src={withBasePath("/media/v2/toast-hands.webp")} alt="朋友们举杯的生活瞬间" width={1260} height={1680} unoptimized />
              </figure>
              <svg className="hero-route" viewBox="0 0 600 700" aria-hidden="true">
                <path d="M92 615C210 550 102 425 270 376c166-48 92-166 242-248" />
                <circle cx="92" cy="615" r="6" />
                <circle cx="512" cy="128" r="6" />
              </svg>
            </div>
            <div className="hero-scroll-cue" aria-hidden="true"><span>SCROLL TO EXPLORE</span><i /></div>
          </section>

          <section className="identity-strip" aria-label="人物关键词">
            <p>IDENTITY / NOW</p>
            <div>
              {identityWords.map((word, index) => (
                <span key={word}>{word}<i>{String(index + 1).padStart(2, "0")}</i></span>
              ))}
            </div>
          </section>

          <section className="personal-map section-pad" aria-labelledby="map-title">
            <SectionMarker number="01" label="PERSONAL MAP / 我把成长放在哪里" />
            <div className="map-heading">
              <Reveal><h2 id="map-title">一张仍在展开的<br />个人地图。</h2></Reveal>
              <Reveal delay={0.1}><p>不是简历里的标签堆砌，而是我正在投入时间、形成证据和反复回看的六个方向。</p></Reveal>
            </div>
            <div className="map-experience">
              <div className="map-list">
                {personalMap.map((item) => (
                  <Link
                    className={activeMap === item.id ? "map-row is-active" : "map-row"}
                    href={item.href}
                    key={item.id}
                    onMouseEnter={() => setActiveMap(item.id)}
                    onFocus={() => setActiveMap(item.id)}
                  >
                    <span>{item.number}</span>
                    <Image className="map-row-thumb" src={withBasePath(item.thumb)} alt={`${item.title}入口图片`} width={900} height={1100} unoptimized />
                    <div><h3>{item.title}</h3><p>{item.kicker}</p></div>
                    <small>{item.date}<br />{item.location}</small>
                    <b>↗</b>
                  </Link>
                ))}
              </div>
              <div className="map-preview" aria-live="polite">
                <Image
                  key={activeMapItem.image}
                  src={withBasePath(activeMapItem.image)}
                  alt={`${activeMapItem.title}的现场影像`}
                  width={1200}
                  height={1500}
                  sizes="(max-width: 900px) 90vw, 34vw"
                  unoptimized
                />
                <div><span>{activeMapItem.number} / {activeMapItem.location}</span><p>{activeMapItem.kicker}</p></div>
              </div>
            </div>
          </section>

          <section className="featured-projects" ref={horizontal} aria-labelledby="featured-title">
            <div className="featured-track" ref={track}>
              <div className="featured-intro">
                <SectionMarker number="02" label="FEATURED PROJECTS / 行动证据" light />
                <h2 id="featured-title">把想法<br />带进现实。</h2>
                <p>横向浏览五个行动现场。每一项都有背景、角色、过程与仍未解决的问题。</p>
                <span className="featured-direction">SCROLL / DRAG →</span>
              </div>
              {featuredProjects.map((project, index) => (
                <article className="featured-card" key={project.id}>
                  <div className="featured-card-media">
                    <Image src={withBasePath(project.image)} alt={`${project.title}项目影像`} width={1260} height={1680} sizes="(max-width: 900px) 86vw, 44vw" unoptimized />
                  </div>
                  <div className="featured-card-copy">
                    <div><span>{project.number}</span><small>{project.period}</small></div>
                    <h3>{project.title}</h3>
                    <p>{project.subtitle}</p>
                    <footer><b>{project.role}</b><Link href={project.href}>进入项目 ↗</Link></footer>
                  </div>
                  <span className="featured-ghost">{String(index + 1).padStart(2, "0")}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="timeline-preview section-pad" aria-labelledby="timeline-preview-title">
            <SectionMarker number="03" label="TIMELINE / 从十八岁到十九岁" />
            <div className="timeline-preview-head">
              <Reveal><h2 id="timeline-preview-title">不是履历表，<br />是一条正在展开的航线。</h2></Reveal>
              <Reveal delay={0.12}><Link className="v2-text-link" href="/journal/">查看完整成长日志 <span>↗</span></Link></Reveal>
            </div>
            <div className="timeline-preview-list">
              {timeline.slice(-4).map((event, index) => (
                <Reveal className="timeline-preview-row" key={event.id} delay={index * 0.06}>
                  <time>{event.date}</time>
                  <div><span>{event.category.toUpperCase()}</span><h3>{event.title}</h3><p>{event.summary}</p></div>
                  {event.media ? <Image src={withBasePath(event.media)} alt={event.title} width={760} height={590} unoptimized /> : <i>{index + 1}</i>}
                </Reveal>
              ))}
            </div>
          </section>

          <section className="life-preview section-pad" aria-labelledby="life-preview-title">
            <SectionMarker number="04" label="LIFE / 项目之外" light />
            <div className="life-preview-head">
              <Reveal><h2 id="life-preview-title">生活不是项目的背景板。</h2></Reveal>
              <Reveal delay={0.1}><p>书、路、工作台、饭桌、十公里，以及认真相遇的朋友。</p></Reveal>
            </div>
            <div className="life-preview-grid">
              {lifePreview.map(([src, alt], index) => (
                <ImageReveal className={`life-tile life-tile-${index + 1}`} key={src}>
                  <Image src={withBasePath(src)} alt={alt} width={1000} height={1200} sizes="(max-width: 700px) 46vw, 24vw" unoptimized />
                </ImageReveal>
              ))}
            </div>
            <Link className="v2-button is-ivory" href="/life/">打开生活相册 <span>↗</span></Link>
          </section>

          <section className="home-contact section-pad" aria-labelledby="contact-title">
            <SectionMarker number="05" label="CONTACT / 交换一种视角" />
            <Reveal>
              <p>我还在路上，也愿意听见不同的路径。</p>
              <h2 id="contact-title">如果你也在做项目、读书或认真生活，<br />也许我们可以认识一下。</h2>
              <div>
                <span className="contact-wechat">微信 · <strong>CyrusYang200761</strong></span>
                <Link className="v2-text-link" href="/privacy/">查看隐私与素材说明 <span>↗</span></Link>
              </div>
            </Reveal>
          </section>
        </main>
        <SiteFooter />
      </div>
    </SiteShell>
  );
}
