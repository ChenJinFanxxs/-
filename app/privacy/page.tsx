import Link from "next/link";
import { PageHero, SectionMarker, SiteFooter, SiteShell } from "@/src/components/v2-shell";

const rules = [
  ["01", "素材来源", "网站图片来自本人提供的资料、公开记录和经筛选的本地素材。正式页面只引用 public/media 下的脱敏 WebP 文件，不从微信临时目录或外部图床加载。"],
  ["02", "人物授权", "未获得明确授权的第三方正脸、昵称、头像、聊天记录与联系方式不进入公开页面。多人场景优先选择手部、场景、物品或无法识别个体的画面。"],
  ["03", "数据表达", "闲鱼数据标注对应快照周期，只用于复盘一次经营实践，不构成收入保证、投资建议或可复制结果。"],
  ["04", "脱敏处理", "涉及第三方账号信息的截图已裁去头像和昵称；证件、身份证、地址、手机号、订单与未脱敏聊天不会上传到公开仓库。"],
  ["05", "联系方式", "本人已明确授权公开微信号 CyrusYang200761；手机号、住址、私人二维码和其他账号仍不公开。"],
  ["06", "更正与撤回", "如素材中的相关人员希望更正或撤回，可通过本人线下渠道提出；确认后会在后续版本移除。"],
];

export default function PrivacyPage() {
  return (
    <SiteShell>
      <main className="archive-page privacy-v2">
        <PageHero eyebrow="PRIVACY / MATERIAL POLICY" title={<>真实记录，<br />也尊重边界。</>} intro="这个网站希望保留真实经历，同时尽量减少对他人身份、隐私和未授权内容的暴露。" meta={["LOCAL ASSETS ONLY", "NO THIRD-PARTY TRACKING", "CONSENT FIRST"]} tone="ivory" />
        <section className="archive-section">
          <SectionMarker number="01" label="POLICY / 公开素材原则" />
          <div className="privacy-rules">{rules.map(([number, title, body]) => <section key={number}><span>{number}</span><div><h2>{title}</h2><p>{body}</p></div></section>)}</div>
          <div className="privacy-tech"><h2>技术侧说明</h2><p>网站为静态导出，不包含登录、表单提交、运行时数据库和分析追踪脚本；图片、字体、图标与核心脚本均随站点本地托管。</p></div>
          <Link className="v2-button is-dark" href="/">返回网站入口 <span>↖</span></Link>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}