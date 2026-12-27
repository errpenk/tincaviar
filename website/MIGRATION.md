# 迁移与验收

**优先保留现在的页面和交互时，建议选 WordPress 插件。** 它在 WordPress 内提供整套前端，网站原有的路径、动效、3D 定制、相册和询价流程继续使用同一套代码。产品和文案仍在本仓库维护。插件不会创建可在区块编辑器或 WooCommerce 中编辑的商品，也不会导入客户与订单。

如果希望继续由 Shopify 管理交易，可以单独部署前端，沿用当前商城的商品和结算链接。这个方案需要可托管静态网站的空间。两个方案都无需重写页面。

## 生成部署包

从仓库根目录进入 `website/`，使用 Node.js 24 LTS。每次更新源码后重建并验证。

```sh
npm ci
npm run build
npm test
npm run package
```

打包会在临时目录重新构建、检查并输出以下文件，现有本地预览不会被覆盖。

| 文件 | 用途 |
| --- | --- |
| `exports/tincaviar-wordpress.zip` | 上传到 WordPress 的插件，内含页面和所有运行资源 |
| `exports/tincaviar-storefront.zip` | 独立静态前端，解压后托管完整目录 |
| `exports/tincaviar.json` | 供未来导入程序使用的内容、SKU 规格、图片路径、分类、SEO 和跳转清单。只导入 JSON 无法还原界面 |

**域名切换前先确定结算地址。** 当前站点和原 Shopify 商城默认都使用 `https://tincaviar.com/`。如果把这个域名改到新服务器，先为原商城配置可访问的独立域名，再用实际地址替换下面的示例重新打包。只改网站地址会让购物车、政策、证书及原文链接仍指向旧地址。

```sh
SITE_URL=https://www.example.com/ SHOPIFY_STORE_URL=https://shop.example.com/ npm run package
```

`SITE_URL` 可含部署子目录，用于独立前端的规范链接、结构化数据和站点地图。WordPress 插件从站点地址自动获取对应前缀。`SHOPIFY_STORE_URL` 填原商城的 HTTPS 根地址。若另开一家店，还需核对 [Shopify 适配文件](src/adapters/shopify.mjs) 的商品地址、8 个变体编号、订阅锚点和 [外部资料链接](src/content/resources.mjs)。仅标准空罐按整箱进入结算，其余型号保持询价。

## 方案一 · WordPress 插件

1. 在测试站备份现有站点，确认允许安装自定义插件，启用支持目录路径的固定链接。确认首页、[页面清单](src/content/site.mjs)、[旧网址](src/content/redirects.mjs) 和 `/sitemap.xml` 没有需要保留的同名页面。插件启用后会优先负责这些地址。
2. 在后台选择“插件 → 安装插件 → 上传插件”，上传 `tincaviar-wordpress.zip` 并启用 **TinCaviar Storefront**。若主机限制小于压缩包大小，可将解压出的整个 `tincaviar/` 上传到 `wp-content/plugins/` 后启用。
3. 页面由插件直接输出，其他路径继续交给 WordPress。确保插件资源与网站同源，关闭对这些页面的 CSS 合并、JS 延迟重排、图片重编码和 HTML 改写。纹理和 Logo 导出需要浏览器能读取像素。使用 HTTPS，确认主机没有拦截 `sitemap.xml`。
4. 运行以下命令，将示例地址换成测试站首页，包含实际子目录。校验使用本地刚才安装的同一份 ZIP，只发 GET 请求，逐页核对 HTML、站点地图、旧网址跳转和所有静态资源。若缓存或其他插件改写响应，命令会报告首个差异。

```sh
npm run verify:wordpress -- https://staging.example.com/
```

更新时保留上一个 ZIP，上传新包替换插件并清理页面缓存。回滚可重新安装上个包，或停用插件恢复原有 WordPress 路由。插件不写入内容表。

插件入口见 [tincaviar.php](src/adapters/wordpress/tincaviar.php)。相关 WordPress 接口为 [parse_request](https://developer.wordpress.org/reference/hooks/parse_request/)、[home_url](https://developer.wordpress.org/reference/functions/home_url/) 和 [plugins_url](https://developer.wordpress.org/reference/functions/plugins_url/)。

## 方案二 · Shopify 结算与独立前端

1. 按实际前端地址与商城地址打包。把 `tincaviar-storefront.zip` 的内容完整部署到静态主机，目录入口使用 `index.html`。此压缩包不适用于 Shopify 主题上传。
2. 依据 `exports/tincaviar.json` 的 `redirects` 在主机上配置旧网址跳转，保留查询参数。子目录部署时，来源和目标都要添加前缀。保留目录末尾的斜杠、相对路径与大小写。将站点地图地址合入域名根目录的 robots.txt。
3. 逐一核对规格与商城链接。如需以后从 Shopify 拉取实时库存或商品，可在适配层接入 [Storefront API](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api)。本版沿用已有变体和购物车链接，未接入实时库存或自动同步。
4. 整体替换网站文件并清缓存。出现问题时恢复上一份完整目录，避免旧脚本和新模型混用。

## 切换前复验

- 桌面和手机查看首页横竖图、轮播、视差、菜单、搜索、目录筛选、规格表、相册放大和返回位置。测试 `/blog/how-to-open-a-caviar-tin/` 的导航和 `/caviar-tins/#ot`。
- 在 `/custom-caviar-tins/?material=aluminium` 和 `?gift=1` 试用旋转、开合、上传 Logo、保存、重新打开、移除与导出。在设备页分别开合冷藏台左右门。
- 从空罐页选择 100 g 和 2 箱，应显示 600 罐。检查购物车目标店铺、规格与数量，复核多行询价、跨页保留和 PDF。当前询价只保存本机记录或打开邮件草稿，没有自动发信。
- 浏览器里的设计、Logo 和询价清单按协议、域名和端口隔离。换域名不会搬走这些数据。要沿用它们，保持同一浏览器与原站同源，切换前另行导出重要文件。
- 检查规范链接、站点地图、旧网址与索引策略。正式站使用正式包。GitHub Pages 预览包单独生成，带有 `.nojekyll` 和禁止索引标记，不开启统计和站点验证。

```sh
SITE_URL=https://errpenk.github.io/tincaviar/ npm run package:preview
```

将 `exports/tincaviar-preview.zip` 的内容作为 `gh-pages` 分支根目录，保留隐藏文件。源码和模型只进入 `main`。
