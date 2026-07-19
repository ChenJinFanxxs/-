import Image from "next/image";
import { Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { shenzhou } from "@/src/data/shenzhou";
import { withBasePath } from "@/src/lib/paths";

export default function ShenzhouProjectPage() {
  return (
    <SiteShell>
      <main className="archive-page case-page shenzhou-v2">
        <PageHero
          eyebrow="CASE 03 / SHENZHOU"
          title={<>从个人经验，<br />到一套实践航线。</>}
          intro={shenzhou.overview}
          meta={["ROLE / 发起与体系设计", "STATUS / 小规模验证", "7 DAYS + 90 DAYS"]}
          tone="navy"
          media={<Image src={withBasePath("/media/v2/editing-studio.webp")} alt="神舟项目内容工作台" width={1260} height={1680} priority unoptimized />}
        />

        <section className="archive-section shenzhou-origin">
          <SectionMarker number="01" label="ORIGIN / 为什么开始" />
          <div className="case-copy-grid"><h2>信息很多，<br />行动证据很少。</h2><p>{shenzhou.origin}</p></div>
          <div className="principle-cells">{shenzhou.principles.map((item, index) => <span key={item}><i>0{index + 1}</i>{item}</span>)}</div>
        </section>

        <section className="archive-section shenzhou-stages">
          <SectionMarker number="02" label="SYSTEM / 三段成长体系" light />
          <div className="stage-cards">
            {shenzhou.stages.map((stage) => (
              <Reveal className="stage-card" key={stage.code}>
                <div><span>{stage.code}</span><small>{stage.duration}</small></div>
                <h2>{stage.name}</h2><p>{stage.summary}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="archive-section seven-day-route">
          <SectionMarker number="03" label="7 DAYS / 最小验证" />
          <div className="case-copy-grid"><h2>先完成一次，<br />再讨论规模。</h2><p>七天启航把注意力放在一个项目和一次公开行动上。它不是速成挑战，也不承诺收益。</p></div>
          <div className="route-nodes">{shenzhou.sevenDays.map(([day, action]) => <div key={day}><span>{day}</span><b>{action}</b></div>)}</div>
        </section>

        <section className="archive-section ninety-day-route">
          <SectionMarker number="04" label="90 DAYS / 持续实践" light />
          <div className="phase-rows">
            {shenzhou.ninetyDays.map((phase) => (
              <article key={phase.period}>
                <span>{phase.period}</span><h2>{phase.name}</h2><p>{phase.action}</p><div><small>行动证据</small><b>{phase.evidence}</b></div>
              </article>
            ))}
          </div>
        </section>

        <section className="archive-section shenzhou-cadence">
          <SectionMarker number="05" label="CADENCE / 交付节奏与边界" />
          <div className="cadence-v2">{shenzhou.cadence.map(([time, action]) => <div key={time}><span>{time}</span><p>{action}</p></div>)}</div>
          <div className="boundary-v2"><h2>公开说明</h2>{shenzhou.boundaries.map((item) => <span key={item}>{item}</span>)}</div>
        </section>

        <section className="archive-section shenzhou-evidence">
          <SectionMarker number="06" label="CURRENT STATE / 仍在验证" />
          <div className="case-copy-grid"><h2>现在更重要的，<br />不是做大。</h2><p>下一阶段要验证的是少量真实参与者的完成率、卡点、问题库与交付节奏。当前页面只说明方法，不把方案写成销售承诺。</p></div>
          <div className="shenzhou-media"><Image src={withBasePath("/media/v2/reading-project-desk.webp")} alt="项目阅读与内容工作桌面" width={1260} height={1680} unoptimized /><Image src={withBasePath("/media/approved/project-books-workbench.webp")} alt="书籍与项目工作台" width={1000} height={760} unoptimized /></div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}