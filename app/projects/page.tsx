import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { featuredProjects } from "@/src/data/v2";
import { withBasePath } from "@/src/lib/paths";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <main className="archive-page projects-index">
        <PageHero
          eyebrow="PROJECT INDEX / 05 ACTIVE ARCHIVES"
          title={<>我做过的事情，<br />和留下的证据。</>}
          intro="这里不只展示结果。每个项目都说明背景、我的角色、采取的动作、阶段数据、边界与还没有解决的问题。"
          meta={["OPERATIONS", "SYSTEM DESIGN", "WRITING", "OFFLINE LEARNING"]}
          tone="coral"
        />
        <section className="archive-section">
          <SectionMarker number="01" label="ALL PROJECTS / 项目索引" />
          <div className="project-archive-list">
            {featuredProjects.map((project, index) => (
              <Reveal className="project-archive-row" key={project.id}>
                <span>{project.number}</span>
                <div><p>{project.period} · {project.role}</p><h2>{project.title}</h2><p>{project.subtitle}</p></div>
                <Image src={withBasePath(project.image)} alt={`${project.title}项目预览`} width={800} height={960} unoptimized />
                <Link href={project.href} aria-label={`进入${project.title}`}>↗</Link>
                <i>{String(index + 1).padStart(2, "0")}</i>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="project-index-note">
          <p>WORKING PRINCIPLE</p>
          <h2>我更愿意展示过程，<br />而不是把偶然结果包装成必然。</h2>
          <div><span>说明数据周期</span><span>区分我的角色</span><span>案例公开先授权</span><span>保留失败和限制</span></div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
