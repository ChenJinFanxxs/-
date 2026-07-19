import Image from "next/image";
import { LightboxGallery } from "@/src/components/lightbox-gallery";
import { Reveal } from "@/src/components/v2-motion";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { lifeChapters } from "@/src/data/v2";
import { withBasePath } from "@/src/lib/paths";

export default function LifePage() {
  return (
    <SiteShell>
      <main className="archive-page life-archive">
        <PageHero
          eyebrow="LIFE ARCHIVE / BEYOND PROJECTS"
          title={<>项目之外，<br />我也认真生活。</>}
          intro="生活不是个人作品集的背景素材。阅读、出发、线下学习、相聚和运动，都以自己的节奏构成我。"
          meta={["BOOKS", "ON THE ROAD", "FRIENDS", "RUNNING", "DAILY LIFE"]}
          tone="navy"
          media={<Image src={withBasePath("/media/v2/toast-hands.webp")} alt="朋友们一起举杯的生活瞬间" width={1260} height={1680} priority unoptimized />}
        />
        {lifeChapters.map((chapter, index) => (
          <section className="life-chapter archive-section" id={chapter.id} key={chapter.id}>
            <SectionMarker number={String(index + 1).padStart(2, "0")} label={`${chapter.date} / ${chapter.location}`} />
            <div className="life-chapter-head">
              <Reveal><h2>{chapter.title}</h2></Reveal>
              <Reveal delay={0.1}><p>{chapter.narration}</p></Reveal>
            </div>
            <LightboxGallery images={chapter.images.map((src, imageIndex) => ({
              src,
              alt: `${chapter.title}影像 ${imageIndex + 1}`,
              caption: `${chapter.date} · ${chapter.location}`,
            }))} className={`chapter-gallery chapter-${index + 1}`} />
          </section>
        ))}
        <section className="life-privacy-note"><span>PRIVACY NOTE</span><p>人物类原始素材仅在获得授权后公开。本页优先使用本人影像、场景、物品和已裁切素材。</p></section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
