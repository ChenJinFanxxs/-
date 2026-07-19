import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/src/components/site-nav";

export const metadata: Metadata = {
  title: "隐私与素材说明",
  description: "小丑鱼个人网站的资料来源、隐私处理和图片授权说明。",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <SiteNav />
      <header>
        <p className="eyebrow">PRIVACY / MATERIALS</p>
        <h1>隐私与<br />素材说明</h1>
        <p>这个网站尽量保留真实，也同样认真保护真实生活中的人。</p>
      </header>
      <div className="privacy-content">
        <section>
          <span>01</span><div><h2>资料来源</h2><p>页面内容来自本人提供的飞书人物资料、公开朋友圈记录、神舟项目方案和授权素材。未经确认的信息不会被补写成事实。</p></div>
        </section>
        <section>
          <span>02</span><div><h2>图片处理</h2><p>网站不直接发布完整朋友圈截图。公开图片均经过重新裁切、压缩与元数据移除；证件、转账、订单、评论头像墙和聊天对象信息不会进入公开目录。</p></div>
        </section>
        <section>
          <span>03</span><div><h2>第三方人物</h2><p>朋友合照和活动合照在没有明确授权时不使用，或只保留无法识别第三方身份的环境与物件画面。</p></div>
        </section>
        <section>
          <span>04</span><div><h2>项目表达</h2><p>神舟项目在这里作为个人项目案例展示，不展示价格、不提供收益承诺，也不设置购买或报名入口。</p></div>
        </section>
        <section>
          <span>05</span><div><h2>联系与更正</h2><p>如果页面中的资料需要更正或撤下，可在本人补充正式联系方式后提出。当前网站不会虚构邮箱、微信或二维码。</p></div>
        </section>
      </div>
      <Link className="button button-dark privacy-back" href="/">返回主页 ↖</Link>
    </main>
  );
}