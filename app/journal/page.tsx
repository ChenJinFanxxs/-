import Image from "next/image";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { timeline } from "@/src/data/timeline";
import { withBasePath } from "@/src/lib/paths";

export default function JournalPage() {
  return (
    <SiteShell>
      <main className="archive-page journal-page">
        <PageHero
          eyebrow="JOURNAL / 2026"
          title={<>从十八岁，<br />走向十九岁。</>}
          intro="一条按时间排列的成长日志：项目节点、在路上、线下学习与生活时刻。不是事后塑造的完美故事，而是当时留下的真实摘要和反思。"
          meta={["MAR — JUN 2026", `${timeline.length} VERIFIED ENTRIES`, "STILL UPDATING"]}
          tone="coral"
        />
        <section className="archive-section">
          <SectionMarker number="01" label="CHRONOLOGY / 成长日志" />
          <div className="journal-system">
            <aside><b>2026</b><span>03 — 06</span><i /></aside>
            <div className="journal-entries">
              {timeline.map((event, index) => (
                <details className="journal-entry" key={event.id} open={index >= timeline.length - 2}>
                  <summary>
                    <time>{event.date}</time>
                    <div><span>{event.category.toUpperCase()} {event.location ? `· ${event.location}` : ""}</span><h2>{event.title}</h2></div>
                    <b>{String(index + 1).padStart(2, "0")}</b>
                  </summary>
                  <div className="journal-entry-body">
                    <div><p>{event.summary}</p><blockquote>“{event.reflection}”</blockquote><small>来源：{event.source} · 状态：已核实</small></div>
                    {event.media ? <Image src={withBasePath(event.media)} alt={event.title} width={900} height={680} unoptimized /> : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
