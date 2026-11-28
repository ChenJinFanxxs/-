# 小丑鱼个人网站

仓库名称：`clownfish-website`。GitHub Pages 发布路径：`/clownfish-website/`。

小丑鱼（孙傲阳）的青年成长、项目实践与生活记录。网站以“青年纪实 × 编辑型作品集 × 航海坐标”为视觉方向，包含首页、神舟项目案例、隐私说明和自定义 404。

## 本地开发

```powershell
pnpm install
pnpm dev
```

项目使用 Next.js App Router，正式构建通过 `output: "export"` 输出到 `out/`，不需要 Node.js 服务器、数据库或 API。

## 质量检查

```powershell
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## 内容维护

结构化内容位于 `src/data/`。公开图片只放在 `public/media/approved/`。完整维护与发布流程见：

- `docs/MAINTENANCE.md`
- `docs/DEPLOYMENT_GITHUB_PAGES.md`
- `docs/PRIVACY_CHECKLIST.md`

## 正式部署

正式托管采用 GitHub Pages，`main` 分支推送后由 GitHub Actions 自动检查并部署 `out/`。仓库名称对应的子路径会在工作流中自动配置，不依赖 Vercel、Cloudflare Pages、国外图床或第三方 CDN。

## 隐私原则

不公开身份证、住址、转账/订单、聊天对象、第三方头像墙或未经确认的人脸素材；原始资料保存在被 Git 忽略的 `materials/raw/` 中。
