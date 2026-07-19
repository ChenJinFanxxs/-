import Image from "next/image";
import { LightboxGallery } from "@/src/components/lightbox-gallery";
import { CountUp, Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { xianyuMetrics, xianyuPhases } from "@/src/data/v2";
import { withBasePath } from "@/src/lib/paths";

export default function XianyuProjectPage() {
  return (
    <SiteShell>
      <main className="archive-page case-page">
        <PageHero
          eyebrow="CASE 01 / XIAN YU OPERATIONS"
          title={<>从第一次上架，<br />到看懂一组真实数据。</>}
          intro="一次基于闲鱼店铺后台的经营实践。重点不是展示赚钱神话，而是记录曝光、浏览、询单、成交和交付之间的关系。"
          meta={["ROLE / 经营、运营、复盘", "PERIOD / 2025.09", "STATUS / 阶段性记录"]}
          tone="navy"
          media={<Image src={withBasePath("/media/v2/xianyu-data-week.webp")} alt="闲鱼店铺七天数据后台截图" width={1260} height={1680} priority unoptimized />}
        />

        <section className="archive-section metric-section">
          <SectionMarker number="01" label="SNAPSHOT / 七天数据快照" />
          <div className="metric-note"><b>2025.09.01 · 近 7 天</b><p>以下数字来自同一张后台截图，只代表该快照周期，不构成长效成绩或收入承诺。</p></div>
          <div className="metric-grid">
            {xianyuMetrics.map((metric) => (
              <div key={metric.label}><span>{metric.label}</span><strong><CountUp value={metric.value} suffix={metric.suffix} /></strong></div>
            ))}
          </div>
          <div className="trend-panel" aria-label="曝光到成交的漏斗示意">
            <div><span>EXPOSURE</span><i style={{ width: "100%" }} /></div>
            <div><span>VIEWS</span><i style={{ width: "54%" }} /></div>
            <div><span>INQUIRIES</span><i style={{ width: "26%" }} /></div>
            <div><span>ORDERS</span><i style={{ width: "12%" }} /></div>
          </div>
        </section>

        <section className="archive-section xianyu-process">
          <SectionMarker number="02" label="PROCESS / 我怎样理解这组数字" light />
          <div className="process-grid">
            {xianyuPhases.map(([number, title, body]) => (
              <Reveal className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></Reveal>
            ))}
          </div>
        </section>

        <section className="archive-section evidence-gallery">
          <SectionMarker number="03" label="EVIDENCE / 后台截图与脱敏说明" />
          <div className="case-copy-grid">
            <h2>证据需要背景，<br />也需要边界。</h2>
            <p>补充的两张周期截图已经裁掉第三方头像和昵称，仅保留数据主体。原始聊天、买家身份、联系方式与未脱敏页面不会进入公开网站。</p>
          </div>
          <LightboxGallery images={[
            { src: "/media/v2/xianyu-data-week.webp", alt: "闲鱼店铺七天数据快照", caption: "2025.09.01 · 近 7 天数据快照" },
            { src: "/media/v2/xianyu-metrics-1042.webp", alt: "裁切脱敏后的闲鱼数据截图一", caption: "脱敏裁切 · 支付金额 1,042 元的阶段截图" },
            { src: "/media/v2/xianyu-metrics-1260.webp", alt: "裁切脱敏后的闲鱼数据截图二", caption: "脱敏裁切 · 支付金额 1,260 元的阶段截图" },
          ]} className="device-gallery" />
        </section>

        <section className="archive-section case-reflection">
          <SectionMarker number="04" label="REFLECTION / 这次实践留下什么" />
          <blockquote>“高曝光不是成交。真正需要持续练习的，是理解用户、说明交付、观察数据，并诚实地复盘每一个环节。”</blockquote>
          <div><b>明确的边界</b><p>不展示未授权聊天与身份信息；不把单周结果扩写成长期收入；不提供投资或收益保证。</p></div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
