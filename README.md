# TinCaviar

[在线预览](https://errpenk.github.io/tincaviar/) · [WordPress 安装](website/MIGRATION.md) · [后台编辑图解](website/docs/wordpress/README.md) · [网站维护](website/README.md) · [素材和渲染](website/ASSETS.md)

网站通过 **TinCaviar Storefront** 插件接入 WordPress。在后台的 **TinCaviar** 菜单里管理产品、页面、文章和全站设置，保存后直接生效。初始 52 页沿用本地前端的排版、交互和 3D 模型。GitHub Pages 提供静态预览。

## 本地开发

使用 Node.js 24 LTS，在仓库根目录执行以下命令。

```sh
cd website
npm ci
npm start
```

打开 [本地预览](http://127.0.0.1:4177/)。在另一个终端进入 `website/`，执行 `npm run build && npm test` 检查当前版本，执行 `npm run package` 生成安装包与内容清单。

## 源码维护入口

| 需要调整的内容 | 文件或目录 |
| --- | --- |
| WordPress 后台、编辑字段、前台渲染与回归测试 | [WordPress 适配器](website/src/adapters/wordpress/)、[PHP 测试](website/tests/wordpress.php) |
| 初始页面、产品、规格、图集、文章、旧网址 | [src/content/](website/src/content/) |
| 导航、布局和页面模板 | [src/components/](website/src/components/)、[render.mjs](website/src/render.mjs)、[home.mjs](website/src/home.mjs)、[pages.mjs](website/src/pages.mjs) |
| 浏览器交互、CSS、图片、字体和网页模型 | [public/](website/public/) |
| 3D 定制、已保存项目、询价清单和 PDF | [src/scene/](website/src/scene/)、[src/workshop/](website/src/workshop/) |
| 域名、Shopify 结算、WordPress 插件、内容导出 | [config.mjs](website/src/config.mjs)、[src/adapters/](website/src/adapters/) |
| 场景制作和重新渲染 | [studio/](website/studio/)、[可编辑的 Blender 文件](TinCaviar-Scenes/) |

日常开发在 `main` 的 `website/` 下进行。`gh-pages` 只存放生成的预览网站。构建网站无需安装 Blender。不要直接编辑 `dist/`、`exports/` 或压缩包内的页面。
