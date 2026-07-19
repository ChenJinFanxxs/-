import Image from "next/image";
import { ReadingShelf } from "@/src/components/reading-shelf";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";
import { withBasePath } from "@/src/lib/paths";

export default function ReadingPage() {
  return (
    <SiteShell>
      <main className="archive-page reading-page">
        <PageHero
          eyebrow="READING & WRITING / OPEN NOTES"
          title={<>书不是装饰，<br />是判断的参照系。</>}
          intro="我读心理学、商业与成长，也把项目里的问题带回书桌。这里展示的是阅读之后留下的判断，而不是完成数量。"
          meta={["PSYCHOLOGY", "BUSINESS", "GROWTH", "ONGOING NOTES"]}
          tone="ivory"
          media={<Image src={withBasePath("/media/v2/reading-cafe.webp")} alt="在咖啡馆阅读和工作的桌面" width={1260} height={1680} priority unoptimized />}
        />
        <section className="archive-section">
          <SectionMarker number="01" label="BOOK SHELF / 可交互阅读书架" />
          <ReadingShelf />
        </section>
        <section className="reading-method">
          <p>MY READING LOOP</p>
          <div>{["带着问题进入", "标记可调用观点", "写下反对与疑问", "回到真实行动"].map((item, index) => <span key={item}><i>0{index + 1}</i>{item}</span>)}</div>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
