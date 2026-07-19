# V2 现状审计

## 基线

- 基线提交：`e391ec3`
- 重构分支：`redesign/v2`
- V1 桌面截图：`output/playwright/v2-baseline/desktop-1440x900.png`
- V1 手机截图：`output/playwright/v2-baseline/mobile-390x844.png`
- 当前线上 `main` 保持不变，V2 验收前不合并。

## 当前结构

- 页面：`/`、`/projects/shenzhou/`、`/privacy/`、404、robots、sitemap。
- 组件：导航、基础 Motion Reveal/Parallax/Hover 组件。
- 数据：profile、projects、timeline、life、values、contact、shenzhou、asset manifest。
- 正式本地图片：`public/media/approved/` 共 18 个 WebP。
- 新素材目录：桌面 `小丑鱼素材` 共 36 个文件。

## 主要问题

1. 首页承载个人介绍、完整时间线、项目、证据、生活和价值观，入口与正文混在同一条长页面里。
2. 项目权重失衡，神舟拥有独立详情，闲鱼、校园实践、阅读、生活和日志没有独立页面。
3. 图片虽真实，但 V1 只使用少量批准素材；首页图片节奏偏统一，缺少编辑式大图/小图关系。
4. 动效以淡入和轻微位移为主，没有标题遮罩、路径绘制、桌面横向项目叙事和章节状态。
5. 内容可探索性弱，导航主要指向首页锚点。
6. 视觉语言已有暖米白、海军蓝、珊瑚橙基础，但圆角、列表和等权布局偏多。
7. V1 桌面与手机均能访问且无横向溢出，GitHub Pages 静态导出基础可靠，应在此基础上演进。

## V2 约束

- 不把网站改成销售页、课程页或简历模板。
- 只使用真实资料；无法核验的内容不写。
- 后台、订单、聊天、昵称、头像必须脱敏。
- 第三方合照在授权前不公开。
- 首页负责建立第一印象与分流，深度内容进入子页面。
- 动效不能阻断阅读、劫持滚动或破坏 reduced-motion。
