# GitHub Pages 部署指南

## 目标架构

本项目使用 Next.js 静态导出并托管在 GitHub Pages：

- `next.config.ts` 保持 `output: "export"`
- `pnpm build` 生成完整的 `out/` 目录
- 页面不使用 Server Actions、API Routes、服务端动态渲染、运行时数据库或 Node.js 服务器
- 图片、图标和核心脚本均随仓库与构建产物发布
- 正式地址使用 GitHub Pages 默认的 `github.io` 地址
- 不购买服务器、不购买域名、不使用需要 ICP 备案的自有大陆域名

## 子路径规则

GitHub Pages 有两种默认地址：

- 普通项目仓库：`https://<用户名>.github.io/<仓库名>/`
- 用户站点仓库 `<用户名>.github.io`：`https://<用户名>.github.io/`

工作流会读取 `GITHUB_REPOSITORY` 与 `GITHUB_REPOSITORY_OWNER`，自动设置：

- `NEXT_PUBLIC_BASE_PATH`
- `NEXT_PUBLIC_SITE_URL`
- Next.js 的 `basePath`
- Next.js 的 `assetPrefix`

普通项目仓库会使用 `/<仓库名>` 作为子路径；用户站点仓库使用根路径。公开目录中的图片通过项目内的 `withBasePath()` 生成正确地址。

## 本地验证

首次安装：

```powershell
pnpm install
```

常规质量检查：

```powershell
pnpm lint
pnpm typecheck
pnpm build
node --test tests/static-export.test.mjs
```

模拟普通项目仓库的 GitHub Pages 子路径：

```powershell
$env:GITHUB_REPOSITORY = "用户名/仓库名"
$env:GITHUB_REPOSITORY_OWNER = "用户名"
$env:NEXT_PUBLIC_BASE_PATH = "/仓库名"
$env:NEXT_PUBLIC_SITE_URL = "https://用户名.github.io/仓库名"
pnpm build
node --test tests/static-export.test.mjs
```

构建完成后应存在：

- `out/index.html`
- `out/projects/shenzhou/index.html`
- `out/privacy/index.html`
- `out/404.html`
- `out/robots.txt`
- `out/sitemap.xml`
- `out/_next/`
- `out/media/approved/`

## 自动部署

工作流文件为 `.github/workflows/deploy-pages.yml`。推送到 `main` 后会自动：

1. 检出代码
2. 安装 pnpm 10.30.3
3. 安装 Node.js 22
4. 配置 GitHub Pages
5. 计算仓库子路径和正式站点地址
6. 使用冻结的 `pnpm-lock.yaml` 安装依赖
7. 执行 lint、类型检查、静态构建与产物测试
8. 上传 `out/`
9. 部署到 GitHub Pages

## 首次上线需要手动完成

1. 在 GitHub 创建一个公共仓库，或确认使用一个现有公共仓库。
2. 将本地代码推送到该仓库的 `main` 分支。
3. 进入仓库 **Settings**。
4. 打开 **Pages**。
5. 在 **Build and deployment** 中将 **Source** 选择为 **GitHub Actions**。
6. 打开 **Actions**，等待 `Deploy GitHub Pages` 工作流完成。
7. 从工作流部署结果或 Pages 设置页获取真实的 `github.io` 公网地址。

GitHub Free 的 Pages 正式站点应使用公共仓库。若仓库已存在其他项目，不应在未确认的情况下覆盖其 `main` 分支。

## 隐私与发布前检查

发布前确认以下内容不在 Git 跟踪范围：

- `.env` 与任何 API Token
- 身份证、证件、家庭住址
- 未脱敏聊天记录、订单与支付截图
- `materials/raw/`
- `materials/review/`
- 私人联系方式原文件

公开图片只允许进入 `public/media/approved/`。原始素材和审核联系表由 `.gitignore` 排除。

## 外部依赖限制

页面运行时不得依赖：

- Google Fonts
- Google Analytics
- YouTube
- 国外图床
- unpkg
- jsDelivr
- GitHub 图片热链

依赖包只在 GitHub Actions 构建阶段安装；访问者加载的核心资源来自同一个 `github.io` 站点。

## 回滚

若新部署有问题：

1. 在 GitHub 中回退有问题的提交，或恢复到最后一个通过验证的提交。
2. 将回退提交推送到 `main`。
3. 等待 GitHub Actions 重新构建并部署。

## 中国大陆访问说明

GitHub Pages 使用 GitHub 的全球基础设施。大陆用户可以尝试直接访问默认 `github.io` 地址，但速度与可达性会受网络运营商、地区和时段影响，无法由项目代码保证。部署成功后应使用真实大陆网络（至少移动数据和一种宽带）分别测试首页、图片、项目页和刷新后的子页面。
