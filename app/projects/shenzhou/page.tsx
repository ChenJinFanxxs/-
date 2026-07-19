"use client";

import Link from "next/link";
import { Reveal, ScrollProgress } from "@/src/components/motion-kit";
import { SiteNav } from "@/src/components/site-nav";
import { shenzhou } from "@/src/data/shenzhou";

export default function ShenzhouProjectPage() {
  return (
    <main className="project-page">
      <ScrollProgress />
      <SiteNav />
      <header className="project-hero">
        <div className="project-hero-grid" aria-hidden="true" />
        <Reveal>
          <p className="eyebrow">CASE STUDY · 2026 / ITERATING</p>
          <h1>神舟<br /><span>PROJECT</span></h1>
        </Reveal>
        <Reveal className="project-hero-intro" delay={0.12}>
          <p>{shenzhou.subtitle}</p>
          <strong>{shenzhou.overview}</strong>
          <div className="project-hero-meta">
            <span>ROLE / 发起与体系设计</span>
            <span>MODE / 小规模验证</span>
            <span>STATUS / 持续迭代</span>
          </div>
        </Reveal>
      </header>

      <section className="case-section case-origin" aria-labelledby="origin-title">
        <div className="case-label">01 / ORIGIN</div>
        <Reveal>
          <h2 id="origin-title">为什么发起</h2>
          <p className="case-lead">{shenzhou.origin}</p>
        </Reveal>
        <Reveal className="principle-strip" delay={0.12}>
          {shenzhou.principles.map((item, index) => (
            <div key={item}><span>0{index + 1}</span><b>{item}</b></div>
          ))}
        </Reveal>
      </section>

      <section className="case-section case-stages" aria-labelledby="stages-title">
        <div className="case-label">02 / ARCHITECTURE</div>
        <Reveal><h2 id="stages-title">三个成长阶段</h2></Reveal>
        <div className="stage-grid">
          {shenzhou.stages.map((stage, index) => (
            <Reveal className="stage" key={stage.name} delay={index * 0.1}>
              <div className="stage-code">{stage.code}</div>
              <p className="eyebrow">{stage.duration}</p>
              <h3>{stage.name}</h3>
              <p>{stage.summary}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-section seven-days" aria-labelledby="seven-title">
        <div className="case-label">03 / 7-DAY ROUTE</div>
        <div className="case-heading-grid">
          <Reveal><h2 id="seven-title">先完成一次<br />最小闭环</h2></Reveal>
          <Reveal delay={0.12}><p>七天不是速成，而是把“我想做”改写成八个能够被验证的动作。</p></Reveal>
        </div>
        <div className="day-route" role="list">
          {shenzhou.sevenDays.map(([day, action], index) => (
            <Reveal className="day-node" key={day} delay={Math.min(index * .05, .25)}>
              <span>{day}</span>
              <b>{action}</b>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-section ninety-days" aria-labelledby="ninety-title">
        <div className="case-label">04 / 90-DAY ROUTE</div>
        <Reveal><h2 id="ninety-title">把偶然的行动，<br />变成自己的方法。</h2></Reveal>
        <div className="phase-table" role="table" aria-label="神舟九十天项目路线">
          <div className="phase-row phase-head" role="row">
            <span role="columnheader">阶段</span><span role="columnheader">核心动作</span><span role="columnheader">行动证据</span>
          </div>
          {shenzhou.ninetyDays.map((phase) => (
            <Reveal className="phase-row" key={phase.period}>
              <div role="cell"><small>{phase.period}</small><b>{phase.name}</b></div>
              <p role="cell">{phase.action}</p>
              <p role="cell">{phase.evidence}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-section cadence-section" aria-labelledby="cadence-title">
        <div className="case-label">05 / DELIVERY RHYTHM</div>
        <div className="case-heading-grid">
          <Reveal><h2 id="cadence-title">固定节奏，<br />持续复盘。</h2></Reveal>
          <Reveal delay={0.12}><p>神舟把陪伴拆成固定动作，避免无边界私聊，也让每一次反馈都围绕真实项目发生。</p></Reveal>
        </div>
        <div className="cadence-grid">
          {shenzhou.cadence.map(([day, action]) => (
            <Reveal className="cadence-item" key={day}>
              <span>{day}</span><p>{action}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-section reflection-section" aria-labelledby="reflection-title">
        <div className="case-label">06 / BOUNDARIES & REFLECTION</div>
        <div className="reflection-grid">
          <Reveal>
            <h2 id="reflection-title">不把项目包装成答案</h2>
            <blockquote>“第一轮先用少量真实参与者跑通，再根据完成率和问题库继续迭代。”</blockquote>
          </Reveal>
          <Reveal className="boundary-list" delay={0.12}>
            <p className="eyebrow">明确边界</p>
            {shenzhou.boundaries.map((item) => <span key={item}>{item}</span>)}
          </Reveal>
        </div>
      </section>

      <section className="case-back">
        <p>END OF LOG / SHENZHOU 2026</p>
        <Link className="button button-primary" href="/">返回个人主页 <span aria-hidden="true">↖</span></Link>
      </section>
    </main>
  );
}