# 内容维护说明

## 常用修改位置

- 个人信息：`src/data/profile.ts`
- 时间线：`src/data/timeline.ts`
- 项目卡片：`src/data/projects.ts`
- 神舟案例：`src/data/shenzhou.ts`
- 生活片段：`src/data/life.ts`
- 价值观：`src/data/values.ts`
- 联系方式：`src/data/contact.ts`
- 已批准素材清单：`src/data/asset-manifest.ts`

## 新增内容规则

1. 先确认事实、日期、地点与人物授权。
2. 图片只放入 `public/media/approved/`，不要直接公开完整社交截图。
3. 去除 EXIF、身份证、住址、订单、转账、聊天记录、第三方姓名/头像等信息。
4. 项目成果要交代口径与背景；不展示无法核验的收入或承诺。
5. 联系方式由本人确认后再写入 `src/data/contact.ts`。

## 发布前检查

运行：

```powershell
pnpm lint
pnpm typecheck
pnpm build
```

随后至少检查 1440px 桌面端与 390px 手机端，并确认减少动态效果偏好有效。