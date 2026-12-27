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
| 添加产品 | 填好名称，选择分类，上传产品图和正文。可选已有 3D 模型，也可只上图。选择模型后可在“360° 预览”单独填写说明和询价备注。先保存草稿，点“预览已保存的草稿”核对，再发布。 |
| 页面 | 首页的名称是 TinCaviar，网址是 `/`。搜索“首页轮播”可分别替换手机竖图、桌面横图与后备图。其他页面可按意大利语原文查找。 |
| 文章 | 修改或新增站内图文指南。编辑正文可使用媒体库和富文本工具栏。外部原文由原网站管理，本站可改导读、封面和入口链接。 |
| 全站设置 | 维护业务邮箱、电话、WhatsApp、主菜单、菜单预览图、页脚、搜索和询价表单文案。 |

- **上架与下架**。首次保存新品时生成固定网址，改名后保留。发布、转草稿或移入回收站会同步更新目录、搜索、询价选项、相关推荐与站点地图。临时下架建议转草稿。恢复回收站的记录后检查发布状态。永久删除的初始产品不会在重新安装时自动出现。
- **产品图片**。现有产品相册至少保留两张。用“上移”和“下移”调整顺序。首页和目录是独立的图片位置。保留类似长宽比，并在手机和电脑端检查裁切和文字换行。新拍图片不会生成新 3D 造型或悬停动画，独有造型需要单独制作模型。
- **价格与箱规**。打开 `Lattine vuote per caviale`，搜索“标准箱价与数量”。8 个规格分别设置每箱罐数和每箱参考价，单位为欧分。输入 `38000` 表示每箱 €380.00。保存后检查规格表、默认说明、计算器、询价单及 CSV。已手动重写的段落请自行复核数字。
- **恢复内容**。原始记录的“恢复原始内容”会在确认并保存后恢复当前安装包里的单条内容，包括名称和图片。网址、发布状态和媒体库保持不变。此操作会覆盖这条记录的自定义修改。如需恢复到某次历史编辑，请使用站点备份。

## 交易、询价和域名

标准空罐继续使用原商城的 8 个变体与购物车链接。WordPress 中的参考价只供前端估算，实际结算价、库存、运费和订单仍由原商城管理。变更箱规时请同步核对商城。新增产品默认接受询价。插件不导入原商城的客户和订单，也不自动发信。询价支持 PDF 和本机邮件草稿，正式发信需另行配置同源邮件服务。

如果使用配套的 Node 邮件服务，请同步更新服务端代码，设置 `QUOTE_CATALOG=wordpress` 和包含站点子目录的 HTTPS `SITE_URL`。代理要保留 `api/quote?catalog=wordpress` 的查询参数，禁用该路径与 `wp-json/tincaviar/v1/quote-catalog` 的缓存。提交时服务端读取当前已发布的产品、箱规和全站业务邮箱。配置不匹配或读取失败时请先保留草稿，确认服务恢复后再发送。详见[发信配置](README.md#本地测试与正式发信)。

**切换正式域名前先核对商城地址。** 当前网站和原商城默认都使用 `https://tincaviar.com/`。若将该域名指向 WordPress，先让原商城使用能访问的独立域名，核对商品、政策、证书与外部原文链接，按下文指定 `SHOPIFY_STORE_URL` 重新打包。WordPress 的页面路径、规范网址和站点地图使用站点地址，支持子目录。

### 询价清单与账户

- 访客清单按浏览器、协议、域名和端口隔离。登录后使用当前 WordPress 账户的清单，同一账户在其他设备登录后可读取。进入清单时刷新数据。若另一个窗口或设备已修改同一设计，旧页面会提示冲突。请重新打开清单，核对最新设计后继续操作。登录不会把本机访客设计自动上传到账户。退出后重新显示本机访客清单。
- 清单保存数量、备注、定制内容、效果图和相关 Logo。确认询价前必须填写姓名、目的国家，并提供有效邮箱或带国际区号的电话。公司和备注可选。联系人、独立保存的项目与编辑器草稿按账户隔离并留在浏览器。仅更换询价表中的邮箱不会切换账户。`127.0.0.1:4177`、静态站点和离线 ZIP 只提供访客模式。
- 登录版通过同源 `admin-ajax.php?action=tc_bag` 读写。请绕过登录用户的整页缓存及该接口的缓存。首次读写时插件会创建带本站数据库表前缀的 `tc_bags` 表。每个账户最多 100 条原始记录，每张图最多 8 MiB，整份清单含编码后的图像最多 32 MiB。使用大图时请为代理请求上限、PHP 的 `post_max_size`、数据库的 `max_allowed_packet` 和 PHP 内存留出余量。
- 用户可逐条移除清单内容。删除 WordPress 用户时会清理其本站清单。备份或迁移时请包括用户、`tc_bags` 表、插件和 `wp-content/uploads/`。清单可能包含客户设计稿，请限制数据库与备份的访问。若改变访问地址，先从原浏览器导出重要文件。换域名时用支持 WordPress 序列化数据的迁移工具更新媒体地址。

## 更新、备份与回滚

后台记录分别存放在 `tc_product`、`tc_page`、`tc_article`、`tc_settings` 四个 WordPress 内容类型中。`_tc_key` 保存固定路径，`_tc_values` 保存改过的字段，`tc_seed_ids` 跟踪首次导入。打包的模板和默认值可随版本升级。覆盖升级不会主动重设已有记录或重新导入已删除的产品。

### 从 2.0 或 2.1 升级到 2.2

1. 先备份数据库、媒体库、原插件目录与 ZIP，在测试站恢复一份副本。保存并关闭正在使用的编辑页。在后台直接替换同名插件，使用管理员账户进入一次后台，清理站点和 CDN 缓存。
2. 插件按旧版字段对照表迁移发布、草稿和回收站中的预置记录。在首次后台访问前，前台按同一套规则读取旧值。需要改写的记录会先把原始值和来源版本保存到独立的 `_tc_before_schema_1`。重试保留首次备份。备份或转换失败时暂停保存，修复数据库问题后打开后台重试。
3. 如出现 **旧版内容待核对**，点提示中的记录链接。部分旧版位置曾用于不同的文字或图片，尤其是从 2.0 升过 2.1 的站点。系统保留旧值，暂时显示对应位置的默认内容或已有新值。请核对后选择正确位置并点击 **更新**，也可选 **稍后核对**。位置已移除时，可先复制到合适字段，再选 **仅保留在备份中**。已有修改的位置会阻止直接覆盖。
4. 核对首页工艺标题和图片、产品名称、箱规、相册与全站设置，再在正式站重复这套步骤。停用插件可恢复 WordPress 原来的路由。回退到旧版需要恢复同一时间备份的数据库、媒体和插件，单独换回旧 ZIP 可能无法读取新版字段。

GitHub 与静态预览不会接收后台编辑。迁移只处理当前数据库仍保存的内容，无法还原升级前已经删除或覆盖的值。请定期做整站备份。

### 维护字段编号

- [fields.json](src/adapters/wordpress/fields.json) 是随源码提交的永久编号表。2.2 首次登记了 2,860 个字段。产品名称、相册、箱规等已有固定键的字段继续沿用原键。模板位置与数据库键分离，页面插入区块或增加包装标签不会重新编号。
- 开发者修改模板或默认文案时，在相同记录下保留原编号，只更新对应定位信息。新增字段使用从未分配过的编号，从 `tc02861` 起递增。不得复用已发布编号，也不要按页面顺序重新生成表。未登记、重复绑定或缺失的字段会阻止打包。
- [legacy.json](src/adapters/wordpress/legacy.json) 固定保存 2.0、2.1 与永久编号的对应关系。删除、合并或改变旧字段含义时，先保留旧编号，新增版本化迁移和回归测试，递增 [migration.php](src/adapters/wordpress/migration.php) 中的 `FIELD_SCHEMA` 并同步导出版本。保留历史转换与备份，覆盖跨版本升级和重复执行。
- [content.mjs](src/adapters/wordpress/content.mjs) 提取字段和 UTF-8 字节范围。[records.php](src/adapters/wordpress/records.php) 导入和读取记录，[admin.php](src/adapters/wordpress/admin.php) 校验、保存与核对旧内容。[render.php](src/adapters/wordpress/render.php) 只替换有变化的字段，[catalog.php](src/adapters/wordpress/catalog.php)、[variants.php](src/adapters/wordpress/variants.php) 和 [metadata.php](src/adapters/wordpress/metadata.php) 分别处理目录、规格及搜索数据。

## 开发、打包和验收

仅在更新模板、脚本、模型、初始内容或商城配置时执行。进入 `website/`，推荐使用 Node.js 24 LTS。

```sh
npm ci
npm run build
npm test
npm run package
npm run verify:package
```

`npm run verify:package` 在临时目录重新构建并逐文件核对现有插件 ZIP，不会覆盖待检包。如使用独立商城域名，打包和验证时需使用相同参数。

```sh
SITE_URL=https://www.example.com/ SHOPIFY_STORE_URL=https://shop.example.com/ npm run package
SITE_URL=https://www.example.com/ SHOPIFY_STORE_URL=https://shop.example.com/ npm run verify:package
```

- `exports/tincaviar-wordpress.zip` 是完整插件。安装前请核对文件名，GitHub 的仓库源码 ZIP 无法直接安装。
- `exports/tincaviar-storefront.zip` 和 `exports/tincaviar.json` 保留独立静态版本与初始内容快照。GitHub Pages 的 `gh-pages` 分支仅提供静态预览。

在**未改过内容的测试站**安装同一份 ZIP 后，将示例地址换成实际测试站地址。以下命令使用本地安装包逐一比对 52 个页面、站点地图、9 个旧网址跳转和全部静态资源。

```sh
npm run verify:wordpress -- https://staging.example.com/
```

装有 WP-CLI 的测试站还可以从 WordPress 根目录执行以下只读测试。用实际文件的绝对路径替换示例路径。测试使用内存中的内容副本。

```sh
wp eval-file /path/to/website/tests/wordpress.php
wp eval-file /path/to/website/tests/wordpress-catalog.php
wp eval-file /path/to/website/tests/wordpress-migration.php
```

上线前用手机与电脑核对首页轮播和视差、菜单、搜索、目录筛选、相册缩放、设备开门、Logo 上传和移除、模型旋转与开盖。默认 100 g 选 2 箱应显示 600 罐。再验证购物车目标店铺、询价跨页保留、PDF、链接和站点地图。最后在测试站新增一个草稿，分别以管理员和匿名访客检查预览权限、发布与下架。
