import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { profile } from "@/src/data/profile";
import { withBasePath } from "@/src/lib/paths";

const beliefs = [
  ["01", "先行动，再定义自己", "我更愿意用做过什么、留下什么证据来理解自己。"],
  ["02", "保持真实，也保持热烈", "结果可以被展示，但背景、限制与偶然性同样应该被说明。"],
  ["03", "把生活放回成长里", "项目、课程、朋友、运动和饭桌，共同构成一个完整的人。"],
  ["04", "让复盘服务下一次行动", "记录不是为了证明过去，而是减少下一次重复踩坑。"],
];

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="archive-page">
        <PageHero
          eyebrow="ABOUT / PERSON FILE 019"
          title={<>一个正在形成中的<br />年轻人。</>}
          intro={profile.introduction}
          meta={["19 YEARS OLD", "ZHANJIANG, GUANGDONG", "STUDENT / BUILDER / WRITER"]}
          media={
            <Image
              src={withBasePath("/media/approved/portrait-cyrus-wide.webp")}
              alt="小丑鱼在海边的个人肖像"
              width={1100}
              height={1450}
              priority
              unoptimized
            />
          }
        />

        <section className="archive-section about-profile">
          <SectionMarker number="01" label="IDENTITY / 此刻的我" />
          <div className="about-profile-grid">
            <Reveal><h2>我不知道将去何方，<br />但我已在路上。</h2></Reveal>
            <Reveal delay={0.1}>
              <p>“小丑鱼”是我的公开昵称。项目之外，我喜欢读书、写作、长跑、健身、吉他和旅行，也会在一次认真吃饭或和朋友见面时停下来。</p>
              <p>这个网站不是一份包装后的成功履历，而是一份可以持续更新的青年成长档案。</p>
            </Reveal>
          </div>
          <div className="about-facts">
            {[
              ["姓名", "孙傲阳 / Cyrus"],
              ["坐标", "广东湛江"],
              ["当前身份", "在读大学生"],
              ["正在练习", "项目实践、阅读、表达、运动"],
              ["长期兴趣", "心理学、商业、人的成长"],
              ["网站版本", "V2 / 2026"],
            ].map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
          </div>
        </section>

        <section className="archive-section about-beliefs">
          <SectionMarker number="02" label="BELIEFS / 我相信的事情" light />
          <div className="belief-grid">
            {beliefs.map(([number, title, body]) => (
              <Reveal className="belief-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="archive-section about-now">
          <SectionMarker number="03" label="NOW / 正在投入的方向" />
          <div className="about-now-grid">
            <Image src={withBasePath("/media/v2/journal-writing.webp")} alt="穿着小丑鱼上衣写作的现场" width={1260} height={1680} unoptimized />
            <div>
              <h2>做真实项目，<br />也建立自己的判断。</h2>
              <ul>
                <li><span>01</span>整理闲鱼实践中的数据、动作与复盘</li>
                <li><span>02</span>持续迭代神舟大学生项目实践体系</li>
                <li><span>03</span>把阅读笔记写成可以反复调用的思考工具</li>
                <li><span>04</span>保持运动，也保持与真实生活的连接</li>
              </ul>
              <Link className="v2-button is-dark" href="/projects/">查看项目档案 <span>↗</span></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
