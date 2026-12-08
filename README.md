# lelyetia的小站

我的个人主页，放基本介绍、大学阶段的获奖情况、收藏的网站和联系方式。使用 Astro 构建，部署于 GitHub Pages。

[访问主页](https://lelyetia.github.io/)

## 本地开发

使用 Node.js 22，在项目根目录运行：

```bash
npm ci
npm run dev
```

开发地址默认为 `http://localhost:4321`，以终端实际输出为准。

## 构建与预览

```bash
npm run build
npm run preview
```

构建结果位于 `dist/`。推送到 `main` 分支后，GitHub Actions 会自动构建并部署网站。

## 内容维护

- 个人介绍：`src/pages/index.astro`
- 获奖情况：`src/data/awards.js`（只写文字，不放证书图片）
- 收藏网站：`src/data/links.js`（在对应分类里加一行 `{ name, url }`）
- 联系方式：`src/data/contacts.js`（只写公开的联系方式）
- 历史封面：`public/images/covers/`

## 致谢

布局与动画参考了 [Fuwari](https://github.com/saicaca/fuwari)。相关许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
