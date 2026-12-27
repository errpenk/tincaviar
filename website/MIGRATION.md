# TinCaviar WordPress 安装与维护

[后台编辑图解](docs/wordpress/README.md) · [本地开发](README.md) · [插件源码](src/adapters/wordpress/)

**日常维护在 WordPress 左侧的 TinCaviar 菜单完成。** 插件自带完整前端、初始内容和资源。启用时自动导入 31 个产品、15 个页面、6 篇站内文章和一组全站设置。编辑后直接保存即可，无需再构建、修改源码或上传整个网站。

## 安装到测试站

1. 备份 WordPress 数据库、媒体库和当前插件。选择允许安装自定义插件的主机，PHP 最低为 7.4，建议使用仍受维护的 PHP 版本。打开 **设置 → 固定链接**，选择“文章名”并保存。
2. 确认首页、[网站地址清单](src/content/site.mjs)、[旧网址](src/content/redirects.mjs)、`/sitemap.xml` 和 `/downloads/tincaviar-formats.csv` 没有要保留的同名页面或文件。启用后，这些地址由插件优先处理。其他地址继续交给 WordPress。
3. 在 **插件 → 安装插件 → 上传插件** 选择 `exports/tincaviar-wordpress.zip`，安装并启用 **TinCaviar Storefront**。该包约 36 MiB。上传受限时，可将解压后的整个 `tincaviar/` 目录传到 `wp-content/plugins/` 后启用。从旧版升级时选择替换同名插件，随后进入一次管理后台。
4. 打开 **TinCaviar → 全部产品** 检查数量，再点 **查看网站**。保留现有主题即可。插件使用原有模板，在展示页直接输出 HTML、样式、脚本、字体、图片和 3D 资源。无需逐页拼装区块。
5. 主机应将不存在的路径转给 WordPress，包括带 `.xml` 和 `.csv` 的上述地址。站点和插件资源采用同源 HTTPS。关闭会重排脚本、合并 CSS、重写图片或改写 HTML 的优化选项。若启用整页缓存，发布后清理相关页面、搜索、站点地图和 CSV 的缓存，预览地址应绕过缓存。

## 日常操作

| 在 TinCaviar 下打开 | 可以做什么 |
| --- | --- |
| 全部产品 | 改名、目录分类与排序、封面、相册、文字、规格、相关推荐、询价备注和搜索信息。目录封面、相册图片与 3D 预览分别管理。 |
| 添加产品 | 填好名称，选择分类，上传产品图和正文。可选已有 3D 模型，也可只上图。先保存草稿，点“预览已保存的草稿”核对，再发布。 |
| 页面 | 首页的名称是 TinCaviar，网址是 `/`。搜索“首页轮播”可分别替换手机竖图、桌面横图与后备图。其他页面可按意大利语原文查找。 |
| 文章 | 修改或新增站内图文指南。编辑正文可使用媒体库和富文本工具栏。外部原文由原网站管理，本站可改导读、封面和入口链接。 |
| 全站设置 | 维护业务邮箱、电话、WhatsApp、主菜单、菜单预览图、页脚、搜索和询价表单文案。 |

- **上架与下架**。首次保存新品时生成固定网址，改名后保留。发布、转草稿或移入回收站会同步更新目录、搜索、询价选项、相关推荐与站点地图。临时下架建议转草稿。恢复回收站的记录后检查发布状态。永久删除的初始产品不会在重新安装时自动出现。
- **产品图片**。现有产品相册至少保留两张。用“上移”和“下移”调整顺序。首页和目录是独立的图片位置。保留类似长宽比，并在手机和电脑端检查裁切和文字换行。新拍图片不会生成新 3D 造型或悬停动画，独有造型需要单独制作模型。
- **价格与箱规**。打开 `Lattine vuote per caviale`，搜索“标准箱价与数量”。8 个规格分别设置每箱罐数和每箱参考价，单位为欧分。输入 `38000` 表示每箱 €380.00。保存后检查规格表、默认说明、计算器、询价单及 CSV。已手动重写的段落请自行复核数字。
- **恢复内容**。原始记录的“恢复原始内容”会在确认并保存后恢复当前安装包里的单条内容，包括名称和图片。网址、发布状态和媒体库保持不变。此操作会覆盖这条记录的自定义修改。如需恢复到某次历史编辑，请使用站点备份。

## 交易、询价和域名

标准空罐继续使用原商城的 8 个变体与购物车链接。WordPress 中的参考价只供前端估算，实际结算价、库存、运费和订单仍由原商城管理。变更箱规时请同步核对商城。新增产品默认接受询价。插件不导入客户和订单，也不自动发信，询价沿用现有的浏览器清单、PDF 和本机邮件草稿。

**切换正式域名前先核对商城地址。** 当前网站和原商城默认都使用 `https://tincaviar.com/`。若将该域名指向 WordPress，先让原商城使用能访问的独立域名，核对商品、政策、证书与外部原文链接，按下文指定 `SHOPIFY_STORE_URL` 重新打包。WordPress 的页面路径、规范网址和站点地图使用站点地址，支持子目录。

浏览器里的 Logo、设计与询价清单按协议、域名和端口隔离。若改变访问地址，先从原浏览器导出重要文件。迁移 WordPress 网站时一并迁移数据库、插件及 `wp-content/uploads/`。换域名时用支持 WordPress 序列化数据的迁移工具更新媒体地址。

## 更新、备份与回滚

后台记录分别存放在 `tc_product`、`tc_page`、`tc_article`、`tc_settings` 四个 WordPress 内容类型中。`_tc_key` 保存固定路径，`_tc_values` 保存改过的字段，`tc_seed_ids` 跟踪首次导入。打包的模板和默认值可随版本升级。覆盖升级不会主动重设已有记录或重新导入已删除的产品。

升级前在测试站验证一份正式站备份，保留原 ZIP。上传新版替换后清缓存，复核之前改过的字段、图片和网址。停用插件可恢复 WordPress 原来的路由。回退代码可重新安装旧 ZIP，完整回退需同时恢复相应版本的数据库和媒体。GitHub 与静态预览不会自动接收后台编辑，安装包和初始 JSON 都不能代替站点备份。

## 开发、打包和验收

仅在更新模板、脚本、模型、初始内容或商城配置时执行。进入 `website/`，推荐使用 Node.js 24 LTS。

```sh
npm ci
npm run build
npm test
npm run package
```

可按实际域名替换打包命令中的示例值。

```sh
SITE_URL=https://www.example.com/ SHOPIFY_STORE_URL=https://shop.example.com/ npm run package
```

- `exports/tincaviar-wordpress.zip` 是完整插件。安装前请核对文件名，GitHub 的仓库源码 ZIP 无法直接安装。
- `exports/tincaviar-storefront.zip` 和 `exports/tincaviar.json` 保留独立静态版本与初始内容快照。GitHub Pages 的 `gh-pages` 分支仅提供静态预览。
- [content.mjs](src/adapters/wordpress/content.mjs) 在构建时提取字段和 UTF-8 字节范围。[records.php](src/adapters/wordpress/records.php) 负责导入与读取，[admin.php](src/adapters/wordpress/admin.php) 负责编辑、校验和保存。[render.php](src/adapters/wordpress/render.php) 只替换有变化的字段，[catalog.php](src/adapters/wordpress/catalog.php)、[variants.php](src/adapters/wordpress/variants.php) 和 [metadata.php](src/adapters/wordpress/metadata.php) 分别处理目录、规格及搜索数据。调整模板结构时请核对字段标识，如有变化应先迁移已保存的值。

在**未改过内容的测试站**安装同一份 ZIP 后，将示例地址换成实际测试站地址。以下命令使用本地安装包逐一比对 52 个页面、站点地图、9 个旧网址跳转和全部静态资源。

```sh
npm run verify:wordpress -- https://staging.example.com/
```

装有 WP-CLI 的测试站还可以从 WordPress 根目录执行以下只读测试。用实际文件的绝对路径替换示例路径。测试使用内存中的内容副本。

```sh
wp eval-file /path/to/website/tests/wordpress.php
```

上线前用手机与电脑核对首页轮播和视差、菜单、搜索、目录筛选、相册缩放、设备开门、Logo 上传和移除、模型旋转与开盖。默认 100 g 选 2 箱应显示 600 罐。再验证购物车目标店铺、询价跨页保留、PDF、链接和站点地图。最后在测试站新增一个草稿，分别以管理员和匿名访客检查预览权限、发布与下架。
