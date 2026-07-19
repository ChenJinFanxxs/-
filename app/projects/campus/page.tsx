import Image from "next/image";
import { Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { campusMethods } from "@/src/data/v2";
import { withBasePath } from "@/src/lib/paths";

export default function CampusProjectPage() {
  return (
    <SiteShell>
      <main className="archive-page case-page">
        <PageHero
          eyebrow="CASE 02 / CAMPUS PRACTICE"
          title={<>让一个模糊想法，<br />进入真实执行。</>}
          intro="校园是我最早的实践现场：需求不总是清楚，资源也不总是充足，但每一次具体交付都在训练沟通、协作与复盘。"
          meta={["ROLE / 实践者、组织者", "PERIOD / 2025—2026", "PLACE / CAMPUS"]}
          tone="ivory"
          media={<Image src={withBasePath("/media/v2/campus-departure.webp")} alt="拉着行李走过广东海洋大学校园" width={1260} height={1680} priority unoptimized />}
        />
        <section className="archive-section">
          <SectionMarker number="01" label="METHOD / 四步实践方式" />
          <div className="campus-method-grid">
            {campusMethods.map(([title, body], index) => (
              <Reveal className="campus-method" key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{body}</p></Reveal>
            ))}
          </div>
        </section>
        <section className="archive-section campus-scenes">
          <SectionMarker number="02" label="SCENES / 学习与执行现场" light />
          <div className="campus-scene-grid">
            {[
              ["/media/v2/journal-writing.webp", "记录", "把一次实践写成可被回看的档案。"],
              ["/media/v2/editing-studio.webp", "制作", "在工作台上完成内容、剪辑与交付。"],
              ["/media/v2/reading-project-desk.webp", "输入", "用阅读为判断补充更多参照。"],
            ].map(([src, title, body]) => (
              <figure key={src}><Image src={withBasePath(src)} alt={`${title}现场`} width={1260} height={1680} unoptimized /><figcaption><h3>{title}</h3><p>{body}</p></figcaption></figure>
            ))}
          </div>
        </section>
        <section className="archive-section campus-lessons">
          <SectionMarker number="03" label="LESSONS / 仍在练习" />
          <div><h2>普通项目也值得认真做。</h2><p>能力往往不藏在宏大的项目名里，而藏在是否明确责任、是否按时交付、是否让信息被理解，以及出现问题时有没有回到现场。</p></div>
          <ul><li>不把群聊里的热闹当作执行</li><li>不把一次结果当作能力定论</li><li>不公开未经授权的同学影像</li></ul>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
