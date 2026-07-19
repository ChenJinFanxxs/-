# V2 动效系统

## 分工

- Motion for React：页面进入、内容 Reveal、按钮反馈、图片悬停、导航展开、灯箱与面板。
- GSAP + ScrollTrigger：首屏标题遮罩、航线路径、桌面项目横向轨道、图片视差、章节节奏。

## 桌面行为

1. Hero 标题按行从遮罩中进入，主肖像从轻微模糊过渡到清晰。
2. 航线路径随首屏滚动绘制，叠放照片产生小幅视差。
3. Personal Map 悬停时切换背景、时间、地点和缩略图，但标题、说明与链接始终可访问。
4. Featured Projects 在桌面通过 ScrollTrigger pin 固定章节并驱动横向轨道；只使用原生页面滚动。
5. 图片悬停只做轻量位移和缩放，不添加重阴影或 WebGL。

## 移动行为

- 不使用复杂 pin、鼠标跟随或视差。
- Personal Map 使用横向 snap 滑动。
- Featured Projects 回退为正常纵向列表。
- 动效只保留短距离 Reveal、图片渐显和轻触反馈。

## 可访问性与清理

- 使用 `gsap.context()` 与 `gsap.matchMedia()`，组件卸载时调用 `revert()`。
- 支持 `prefers-reduced-motion`；关闭 pin、视差、路径绘制和大幅缩放。
- 动画不改变文档结构，不隐藏核心信息，不产生必须等待的开场。
- 所有交互可通过键盘访问；灯箱支持 Escape 关闭。
