"use client";

import Image from "next/image";
import Link from "next/link";
import { HeroImage, HoverLift, Parallax, Reveal, ScrollProgress } from "@/src/components/motion-kit";
import { SiteNav } from "@/src/components/site-nav";
import { contact } from "@/src/data/contact";
import { lifeMoments } from "@/src/data/life";
import { profile } from "@/src/data/profile";
import { projects } from "@/src/data/projects";
import { timeline } from "@/src/data/timeline";
import { values } from "@/src/data/values";
import { withBasePath } from "@/src/lib/paths";

const sectionNumbers = {
  about: "01",
  timeline: "02",
  projects: "03",
  evidence: "04",
  life: "05",
  values: "06",
  contact: "07",
};

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <SiteNav />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-coordinates" aria-hidden="true">
          {profile.coordinates} · LOG 019
        </div>
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">{profile.eyebrow}</p>
          </Reveal>
          <h1 id="hero-title" className="hero-title">
            <span>小丑鱼</span>
            <span className="hero-title-outline">CYRUS</span>
          </h1>
          <Reveal className="hero-statement" delay={0.14}>
            {profile.headline.split("\n").map((line) => (
              <span key={line}>{line}</span>
            ))}
          </Reveal>
          <Reveal className="hero-actions" delay={0.22}>
            <a className="button button-primary" href="#about">
              认识我 <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#timeline">
              查看我的经历 <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>

        <div className="hero-visual">
          <HeroImage>
            <Image
              src={withBasePath("/media/approved/portrait-cyrus-wide.webp")}
              alt="小丑鱼在海边的个人肖像"
              width={470}
              height={560}
              priority
              sizes="(max-width: 768px) 84vw, 36vw"
              unoptimized
            />
          </HeroImage>
          <div className="photo-caption">
            <span>FRAME 05.16</span>
            <span>ZHANJIANG / 2026</span>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span>正在成长</span>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-title">
        <SectionIntro number={sectionNumbers.about} label="ABOUT / 一个更完整的人" />
        <div className="about-grid">
          <Reveal className="about-title-wrap">
            <h2 id="about-title" className="display-heading">
              不只做项目，
              <br />也认真生活。
            </h2>
          </Reveal>
          <Reveal className="about-copy" delay={0.12}>
            <p>{profile.introduction}</p>
            <div className="temperament-list" aria-label="人物关键词">
              {profile.temperament.map((item, index) => (
                <span key={item}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="interest-field" delay={0.2}>
            <p className="small-label">CURRENT INTERESTS</p>
            <div className="interest-cloud">
              {profile.interests.map((interest) => (
                <span key={interest}>{interest}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section timeline-section" id="timeline" aria-labelledby="timeline-title">
        <SectionIntro number={sectionNumbers.timeline} label="TIMELINE / 十八岁到十九岁" />
        <div className="section-heading-row">
          <Reveal>
            <h2 id="timeline-title" className="display-heading">一条正在展开的航线</h2>
          </Reveal>
          <Reveal className="section-note" delay={0.1}>
            不是履历表，而是每一次出发、卡住、复盘和继续。
          </Reveal>
        </div>
        <div className="timeline" role="list">
          {timeline.map((event, index) => (
            <Reveal className="timeline-item" key={event.id} delay={Math.min(index * 0.04, 0.2)}>
              <div className="timeline-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-meta">
                <time>{event.date}</time>
                <span>{event.location ?? event.category.toUpperCase()}</span>
              </div>
              <div className="timeline-copy">
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
                <blockquote>“{event.reflection}”</blockquote>
              </div>
              {event.media ? (
                <HoverLift className="timeline-media">
                  <Image src={withBasePath(event.media)} alt={event.title} width={640} height={490} sizes="(max-width: 768px) 88vw, 27vw" unoptimized />
                </HoverLift>
              ) : (
                <div className="timeline-bearing" aria-hidden="true">{140 + index * 17}°</div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects" aria-labelledby="projects-title">
        <SectionIntro number={sectionNumbers.projects} label="PROJECTS / 我做过的事情" />
        <Reveal>
          <h2 id="projects-title" className="display-heading">从想法到行动证据</h2>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <HoverLift className={`project-row ${project.featured ? "project-featured" : ""}`} key={project.id}>
              <article>
                <div className="project-number">P.{String(index + 1).padStart(2, "0")}</div>
                <div className="project-main">
                  <p className="eyebrow">{project.period} · {project.role}</p>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
                <div className="project-detail">
                  <p>{project.background}</p>
                  <div className="skill-list">
                    {project.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                  {project.id === "shenzhou" ? (
                    <Link className="button button-dark" href="/projects/shenzhou/">
                      查看完整记录 <span aria-hidden="true">↗</span>
                    </Link>
                  ) : null}
                </div>
                {project.media ? (
                  <Image className="project-thumb" src={withBasePath(project.media)} alt={project.title} width={335} height={335} unoptimized />
                ) : null}
              </article>
            </HoverLift>
          ))}
        </div>
      </section>

      <section className="section evidence-section" id="evidence" aria-labelledby="evidence-title">
        <SectionIntro number={sectionNumbers.evidence} label="EVIDENCE / 一些真实结果" />
        <div className="evidence-grid">
          <Reveal>
            <h2 id="evidence-title" className="display-heading">我更愿意展示过程，<br />而不是炫耀结论。</h2>
          </Reveal>
          <Reveal className="evidence-principles" delay={0.12}>
            {["先小规模验证", "每周留下复盘", "数据说明背景", "公开案例先授权"].map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal className="shenzhou-preview" delay={0.16}>
          <div>
            <p className="eyebrow">FEATURED PROJECT / SHENZHOU</p>
            <h3>7 天启航<br />90 天陪跑<br />长期掌舵</h3>
          </div>
          <div className="route-map" aria-label="神舟三个成长阶段">
            {["启航", "陪跑", "舵手"].map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{item}</b>
              </div>
            ))}
          </div>
          <p>
            把零散经验整理成可执行、可验证、可复盘的路径。它首先是一项大学生项目实践，不是一张销售海报。
          </p>
        </Reveal>
      </section>

      <section className="section life-section" id="life" aria-labelledby="life-title">
        <SectionIntro number={sectionNumbers.life} label="LIFE / 除了项目" />
        <div className="section-heading-row">
          <Reveal><h2 id="life-title" className="display-heading">生活不是项目的背景板</h2></Reveal>
          <Reveal className="section-note" delay={0.1}>书、路、工作台、饭桌，以及偶尔停下来的瞬间。</Reveal>
        </div>
        <div className="photo-wall">
          {lifeMoments.map((moment, index) => (
            <Parallax className={`life-photo life-photo-${index + 1} life-${moment.ratio}`} key={moment.title}>
              <figure>
                <Image src={withBasePath(moment.media)} alt={moment.note} width={640} height={490} sizes="(max-width: 768px) 88vw, 36vw" unoptimized />
                <figcaption>
                  <span>{moment.title}</span>
                  <p>{moment.note}</p>
                </figcaption>
              </figure>
            </Parallax>
          ))}
        </div>
      </section>

      <section className="section values-section" id="values" aria-labelledby="values-title">
        <SectionIntro number={sectionNumbers.values} label="VALUES / 我相信的事情" />
        <h2 id="values-title" className="sr-only">我相信的事情</h2>
        <div className="value-list">
          {values.map((value, index) => (
            <Reveal className="value-item" key={value.quote}>
              <span className="value-index">0{index + 1}</span>
              <blockquote>{value.quote}</blockquote>
              <p>{value.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <SectionIntro number={sectionNumbers.contact} label="CONTACT / 认识一个人" />
        <Reveal className="contact-inner">
          <p className="eyebrow">LET&apos;S EXCHANGE A VIEW</p>
          <h2 id="contact-title">{contact.heading}</h2>
          <p>{contact.body}</p>
          <button className="button button-disabled" type="button" disabled>
            {contact.label}
          </button>
          <Link className="privacy-link" href="/privacy/">隐私与素材说明 ↗</Link>
        </Reveal>
      </section>

      <footer className="site-footer">
        <span>小丑鱼 / 孙傲阳</span>
        <span>GROWTH LOG · 2026</span>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>返回顶部 ↑</a>
      </footer>
    </main>
  );
}

function SectionIntro({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-intro" aria-hidden="true">
      <span>{number}</span>
      <p>{label}</p>
      <i />
    </div>
  );
}