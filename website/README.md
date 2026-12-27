# TinCaviar 网站维护

网站采用 Vue 3 组件和 Node.js 预渲染。浏览器直接读取 HTML，无需加载 Vue 运行时。esbuild 按页面压缩样式和交互，搜索与询价在首次打开时加载。

日常内容在 **WordPress → TinCaviar** 中管理，保存后直接生效。参阅[后台编辑图解](docs/wordpress/README.md)和[插件安装与迁移](MIGRATION.md)。下文介绍源码、初始内容和独立静态前端的维护。

## 本地预览

在这个目录使用 Node.js 22.15+ 或 24 LTS。新环境先执行 `npm ci`，再用 `npm start` 构建并启动 [本地预览](http://127.0.0.1:4177/)。已有服务运行时，只需执行 `npm run build && node src/check.mjs`，然后刷新浏览器。每次更新同一个 `dist/`。请编辑源码，不要直接修改构建结果。

`npm test` 检查询价邮件、附件与重试，并检查已生成的标题、描述、H1、规范网址、JSON-LD、图片替代文本、站内链接和锚点、站点地图、规格与 CSV，并检查首页 HTML 直接引用的 CSS 与 JS 是否合计低于 32,000 字节。图片、字体和动态加载的资源另计。人工复查时请在手机及桌面测试导航、搜索、按箱换算、多规格询价、样品询价和中国服务入口。

使用 `npm run offline` 生成上级目录的 `TinCaviar-Studio-Preview.zip`，打包时使用系统的 `zip` 命令。解压后打开 `index.html`。离线版会将字体嵌入 CSS，保留许可文件。原商城、外部文章和邮箱功能需要相应的网络或应用支持。

## 内容和询价

- `src/components/Shell.vue` 管理站点导航和页脚，`src/content/site.mjs` 汇集路由、页面标题和描述，`src/render.mjs` 生成页面。首页与基础页在 `src/home.mjs` 和 `src/pages.mjs`。
- `src/content/formats.mjs` 定义标准规格和箱数，`src/adapters/shopify.mjs` 记录商城变体编号。规格、每箱数量、Shopify 变体须同步核对。规格表、询价、批发计算器与 CSV 共用这些数量。`estimateCents` 以欧分记录[商城](https://tincaviar.com/products/tincaviar-lattine-per-caviale)的参考箱价。空罐页与批发页根据箱价估算单罐成本与合计，结算和运费以原商城为准。
- `src/content/collections.mjs` 和 `src/content/briefs.mjs` 管理专业罐型、设备与配件。31 个产品详情页各有独立的产品编号，礼盒同时出现在两个目录。[设备与配件](http://127.0.0.1:4177/machines-accessories/) 包含 5 组 15 项。在源码中新增初始询价产品时，同步核对目录、相册、询价编号、相关推荐和 `src/check.mjs` 中的产品总数。125 g 和 200 g 仅接受询价。取得供应商文件前，保留特殊型号、颜色、内涂层、尺寸、定制起订量和交期的询价状态。不要把参考图、品牌概念图或渲染图当成型号实拍。图片出处见 [ASSETS.md](ASSETS.md)。
- `src/content/trade.mjs`、`src/components/Trade.vue` 和 `src/content/guides.mjs` 管理中国服务、出口、批发和采购指南。当前整站使用意大利语，保留原路由和同一个 `dist/`。目录入口 `/caviar-tins/` 与旧链接 `/caviar-tins/#all` 均从顶部开始，默认选中 Tutti。旧入口 `/zh/` 指向首页，中国服务页为 `/caviar-tins-china/`。
- `src/content/sections.mjs` 定义首页产品系列与批发服务的顺序、图片和文字。`Shell.vue` 与 `Series.vue` 共用相同的锚点。桌面和手机共用左侧菜单。点击“罐型与礼盒”“设备与配件”“批发服务”的标题可直达各组的“全部”，批发服务指向首页的 `#wholesale` 概览。点击右侧加号或用键盘聚焦后按空格可展开子菜单，当前分类和展开的主菜单会高亮。前两组分别读取 `src/content/collections.mjs` 的 `tinLinks` 和 `equipmentLinks`，同时生成目录页的六组罐型筛选、五个设备与配件分类页。罐型目录中的“规格表”从分类栏和抽屉打开同一弹窗，关闭时保留分类和滚动位置。空罐页的规格表与弹窗均读取 `src/pages.mjs` 的 `formatChart`。`public/menu.js` 在首次展开时加载，桌面端悬停或用键盘聚焦菜单项即可浏览配图。首页首屏由 `src/home.mjs` 与 `public/styles/home.css` 管理，按屏幕比例切换横竖构图，四张图每 4.2 秒切换一次，图片解码完成后同步切换标题与链接，支持暂停、箭头、键盘与触屏滑动。切出标签页、开启对话框或离开首屏时暂停计时。系统启用减少动态效果或浏览器开启省流量时默认暂停轮播。
- `public/stories.js` 依据原生滚动位置同步首屏视差、系列大图、介绍和分段进度条。开启减少动态效果后，系列恢复普通图文流。
- `public/site.js` 在内容接近视窗时加载样式。跳转到页内锚点时，会先排好前面的章节。搜索与询价面板首次使用时加载。
- `src/network.mjs` 在首页和配送页复用原站世界地图。城市定位以原图的 1500 × 844 像素为基准，纽约和罗马提供备货咨询，上海入口跳转中国采购。`public/network.js` 处理光斑、路线、焦点和各地服务说明。
- `src/dining.mjs` 为首页和指南页提供 7 篇原站文章的封面图、意大利语导读及意大利语原文入口。`public/dining.js` 匀速循环滚动，鼠标移入或键盘聚焦文章时暂停，离开后从原位置续播，也可手动暂停、滑动或按箭头翻页。两处轮播离开可视区域时自动暂停，启用减少动态效果时可手动播放。首页的常见问题与联系页共用 `src/content/sections.mjs` 中的 FAQ。
- `src/quote.mjs` 与 `public/quote.js` 负责本机复核。当前构建关闭服务器投递，联系方式选填。可以下载效果图、复制询价单并返回修改。「用邮箱询价」通过 mailto 打开已填写的本机邮件草稿，附件需手动添加，发送由用户确认。
- `src/content/dimensions.js` 的 Prestige Line 尺寸来自折页第 4 页，仅供确认选型。折页的 10 g 列为每箱 1,000 套，网站沿用商城 10 g 变体的每箱 500 罐。规格表、常见问题、指南、计算器、询价单和 CSV 均沿用此数量。折页的 200 g 与 250 g 列为相同尺寸，制作标签、内托、模具前请核对图纸。

## 产品与宣传图片

`studio/tins.py` 中的 `champagne` 控制浅香槟金罐身。目录用 `-tile.webp`，详情页使用整体视角和 `-detail.webp`。宣传图分别由 `studio/editorial.py`、`studio/accessory_sets.py` 和 `studio/journal.py` 生成。渲染命令见 [ASSETS.md](ASSETS.md)。构建检查会核对页面正文图片地址是否重复，以及无图产品的相册、搜索和结构化数据。

[原装大罐（OT）](http://127.0.0.1:4177/caviar-tins/#ot)、1 kg 和 1.7 kg 两个规格及钉合式原装罐均有目录图、整体图和细节图。整体比例和扣合结构为示意。首页产品系列的原装大罐章节使用原车间实拍 `original-tin.jpg`。其他鱼卵包装罐、OT 开罐器、电子秤、保冷箱和凝胶冰袋共用相册与 360° 模型。模型按照通用样式制作，开罐器为概念款，适配性需结合罐盖确认。其他鱼卵包装罐的两层橙色鱼卵由 `studio/roe.py` 生成，顶层随粒径和位置略有起伏。分装设备、真空封口机、空罐及工具灭菌柜和冷藏工作台均按通用参考图建模。真空封口机的透明上盖和灭菌柜的侧门可在 3D 视图中开合。灭菌柜的相册和 3D 视图共用开关状态，在模型上点柜门也能切换。冷藏工作台左右柜门独立开合，每侧内置两层不锈钢网架。

产品棚景外缘、相册、目录卡片和 3D 视图统一使用浅灰底 `#e4e4e4`。构建之后，`npm test` 会检查所有产品渲染图的四边。

首页的“鱼子酱罐定制”沿用 `studio/prestige.py` 的玄武岩和碎冰场景。“鱼子酱礼盒”和“设备与配件”由 `studio/tabletop.py` 以独立的横竖机位分别拍摄林间原木和溪边岩石场景。环境模型位于 `studio/woodland.py` 和 `studio/tidepool.py`，纹理、蕨类模型和环境光均存放在 `studio/habitat/`，不随网页发布。“品牌故事”采用原鲟鱼照片经 imagegen 编辑的河床场景，原片保留。产品与宣传图按模型的投影范围取景。礼盒纸标先校正原图透视，再映射到圆形盖面。设备与配件组合图 `process.webp` 使用贝母勺，塑料分装勺的三张商品图使用黑色材质。网页模型的七张后备图由 `studio/webgl.mjs` 从实际 WebGL 画布导出。

首页四张产品卡中的设备图 `campaign/card-station.webp` 由 `studio/editorial.py` 单独取景，与旁边的礼盒使用相同方位角和俯角。设备目录与分装台详情页仍用 `studio/render.py` 各自的机位。

“设备与配件”总览图 `machines-accessories.webp` 中，浅金色罐身和罐盖放在深色石面上，细小鱼籽在罐中央自然隆起，右侧保留原有的金色开罐钥匙。`studio/imperial.py` 定义罐盖的金色卷边与黑色盖面。`studio/accessory_sets.py` 使用 `public/images/tincaviar-pdf26.png` 在盖面呈现 TinCaviar 烫金标志。

鱼子酱每粒有独立的长短轴、朝向、偏心和表面变化，在罐口内铺成圆形。装箱动画的顶层齐平，颗粒始终留在罐内。单粒的基准直径在标称值的 70% 至 130% 之间随机变化，仅用于模拟自然差异。固定种子使同一规格切换视角时排列保持一致。运行 `blender -b --python-exit-code 1 -P studio/test_roe.py` 检查 Blender 的颗粒坐标与不规则轮廓，运行 `npm test` 检查网页十种规格的粒径、间距、平整度和圆周覆盖。

## 在线定制

首页和 [Logo 定制页](http://127.0.0.1:4177/custom-caviar-tins/) 共用 `src/components/Designer.vue`、`public/designer.js` 和 `src/scene/branding.js`。可切换[马口铁罐](http://127.0.0.1:4177/custom-caviar-tins/?material=tinplate)、[铝罐](http://127.0.0.1:4177/custom-caviar-tins/?material=aluminium)与[礼盒全貌](http://127.0.0.1:4177/custom-caviar-tins/?gift=1)，选择意向罐色与八种规格。选择材质时默认搭配金色或银色，手动选色后保留所选颜色。材质、意向罐色和规格分别计入询价。`src/content/dimensions.js` 记录 Prestige 折页第 4 页的直径和总高。`src/scene/formats.js` 以 30 g 为基准，按所选毫米尺寸计算模型直径与高度。取景随画面调整。10、20、30 和 50 g 的外径均为 63.7 mm。定制预览、空罐选型、装箱和询价效果图共用闭盖比例。`npm test` 测量马口铁、铝罐和礼盒示例金属外壳的三轴包围盒，核对全部十种尺寸。印刷工艺和起订量以报价确认为准。

选择「360°」可拖动观察模型和开合盖子。「Dall’alto」与「Profilo」分别显示俯视和侧视正交投影。右上角进入全屏，按 Esc 或点关闭可回到原位。上传后自动俯视，拖动或按方向键移动 Logo，Shift 加方向键可加大步长，Home 居中。使用滑杆调整大小和旋转角度。「Centra」保留尺寸和角度，「Ripristina」恢复初始布局。自定义图案会替换示例克重和商标。礼盒模式编辑时单独显示罐盖，切回「360°」可查看整体。询价记录相对印刷半径的水平和垂直偏移，向右、向下为正，旋转角度顺时针为正。

Logo 由 `src/scene/read-logo.js` 在浏览器中读取。支持 PNG、JPEG、WebP 及静态 SVG，最大 8 MiB。当前 Logo 文件保存在浏览器 IndexedDB 中。颜色、比例、旋转和位置通过 localStorage 同步，拖动时无需重写图片。首页和定制页共用这份设计，产品卡片、展开大图、礼盒与罐盖的 3D 预览会同步显示。点击「Rimuovi il logo」恢复默认样式，其他标签页也会更新。已单独保存的项目和询价记录保留各自的设计。点击复核时，Three.js 以正对 Logo 的机位输出 PNG，罐装为 1680 × 1140，礼盒为 1320 × 1480。Logo 和渲染图仅供本机查看与下载。PNG、JPEG 和 WebP 保留原始文件内容，静态 SVG 转为透明 PNG。浏览器不支持 WebGL 时，页面说明无法生成 3D 图片，其他选项仍可复核。

### 保存、高清图片与询价袋

- 「Salva progetto」保存独立项目。保存后刷新当前链接可恢复，或从「Progetti salvati」重新打开、下载 PNG、加入清单或删除。更新项目不会覆盖先前加入清单的副本。用清单内的「Personalizza」修改原条目并保留数量和备注。
- 「Esporta in HD」支持当前视角、开盖、合盖、俯视和侧视。单张 PNG，多个视角 ZIP。罐体为 2560 × 1920，礼盒为 2048 × 2560。所有项目成图、下载及询价效果图均由 `src/scene/showroom.js` 在右下角合成独立的 TinCaviar 标志。客户原稿仅作为编辑素材保留，不提供独立下载入口。
- 页眉的「Preventivo」显示询价条目数。定制器可直接加入清单，其他商品从「Richiedi un preventivo」选择规格和数量，按「Aggiungi alla lista preventivo」。只有标准空罐按整箱换算，定制和特殊规格按需询价。箱数上限为 9,999,999，件数上限为 999,999,999。选填数量可以留空。已改名的产品自动使用新编号，未识别的旧条目保留原编号并可单独移除。定制预览等待 8 秒后可先按文字规格加入清单，高清导出等待上限为 20 秒。
- `src/workshop/storage.js` 使用 IndexedDB 在本浏览器保存项目、询价条目和选填联系人。使用相同地址和浏览器访问才可恢复。移除清单条目、删除项目、清空联系人或清除站点数据可移除相应记录。请优先使用 HTTP 本地预览，浏览器对离线文件的存储支持有所不同。
- `src/workshop/panel.js` 管理抽屉和编辑，`order.js` 计算数量。`files.js` 在 PDF 或 ZIP 下载时加载。PDF 包含统一的联系信息、采购要求、逐项规格、定制效果图和标准罐装箱汇总。可选邮件草稿需手动添加 PDF。没有自动发送。

### 本地测试与正式发信

- `npm start` 运行 [本地预览](http://127.0.0.1:4177/)，预览服务不加载邮件模块，`/api/quote` 不接受 POST 请求。表单只在浏览器内工作，不产生 `.eml`。如需只核对静态站点，可用 `npm run build && node src/check.mjs`。
- 已保留将来的正式询价功能。要启用时须在 `src/assets.mjs` 显式使用 `quoteDialog(requests, {delivery:true})`，并按以下说明单独部署邮件服务。当前不启用。
- 正式收件使用独立的 `npm run mail` 服务。只在服务器环境变量或项目根目录的私有 `.env` 配置下表参数。该文件不进入构建目录。发件地址须为服务商允许使用的地址。发送失败时页面保留草稿，收件服务器接受后才返回成功。同一进程内相同请求标识防重复 1 小时。

| 参数 | 用途 |
| --- | --- |
| `SITE_URL` | 与构建所用正式 HTTPS 地址一致，默认 `https://tincaviar.com/` |
| `SMTP_HOST`, `SMTP_PORT` | 服务商的 SMTP 主机及端口，587 用 STARTTLS，465 用 TLS |
| `SMTP_USER`, `SMTP_PASS` | 邮箱服务商提供的账户和应用密码 |
| `SMTP_FROM` | 已验证的发件邮箱 |
| `QUOTE_TO` | 业务收件邮箱，默认 `info@tincaviar.com` |
| `PORT` | 邮件服务监听的本机端口，默认 4178 |

正式站继续由 Web 服务器托管 `dist/`。同源转发 `/api/quote` 的 GET 和 POST 到本机邮件服务。若部署在子目录，转发该目录下的 `api/quote` 到同一后端路径。保留 Origin，覆盖 X-Real-IP，关闭请求缓存，允许 17 MiB 的表单请求。SMTP 服务商需要能接收含 MIME 编码的完整邮件。缺失配置时发信服务拒绝启动，单独上传静态文件只能复核。示例 Nginx 配置如下。

```nginx
location = /api/quote {
    client_max_body_size 17m;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header Origin $http_origin;
    proxy_pass http://127.0.0.1:4178/api/quote;
    proxy_cache off;
}
```

## 产品资料依据

- 产品系列与三种外观意向见《Documento (13)》第 2 节，罐型术语另见《Documento (12)》第 3 至 5 节。搜索关键词不能证明商品在售。
- [官网空罐页](https://tincaviar.com/products/tincaviar-lattine-per-caviale)明确列出马口铁和铝。[官网首页](https://tincaviar.com/)确认客户品牌定制。金色、银色和黑色是询价意向，具体配色和工艺须另行确认。
- 分装手册《Manuale_Repacking_Caviale》第 2 页与英文手册第 1 页列出工位用品。作为分装工具咨询，均不承诺在售。设备与配件共 15 款。新产品均只接受询价。全部 15 款与罐型共用 `src/content/catalog.mjs` 中的 `galleryTile` 目录图和 `productPhotos` 详情图。钥匙与标签页可打开官网原图，刮刀页可打开手册第 10 页原图。
- 产品折页第 2 页列有铝制容器和 OT 开罐钥匙，第 3 页有盖内侧照片，第 5 页提及铝制气密封盖。[官网认证资料](https://tincaviar.com/cdn/shop/files/CERTIFICAZIONI_TIN_CAVIAR_1.pdf?v=1779699632)第 1 页提到预灭菌包装罐，第 15 页列出金色涂层马口铁及软塑料圈样品。送检样品所用材质不能外推至全部罐型。

## 3D 包装展示

[首页](http://127.0.0.1:4177/#assembly) 和[定制页](http://127.0.0.1:4177/custom-caviar-tins/#assembly) 的滚动装箱由 `src/components/Assembly.vue` 管理。装箱流程、外盒和内托尺寸仅用于视觉演示。编辑镜头、滚动进度及四步定位时修改 `src/scene/main.js`，光照与材质在 `studio.js`，金属罐和鱼子酱、礼盒、纸箱模型分别在 `tin.js`、`gift.js`、`carton.js`。

[产品目录](http://127.0.0.1:4177/caviar-tins/) 和各产品相册，[真空罐的颜色选择](http://127.0.0.1:4177/vacuum-caviar-tins/) 和[开罐钥匙](http://127.0.0.1:4177/caviar-tin-opener/) 共用 `src/components/Viewer.vue` 和 `src/scene/showroom.js`。拖动或按左右方向键均可旋转。`src/scene/opener.js` 提供开罐钥匙和礼盒凹槽轮廓。钥匙按参考照片拟合比例。礼盒示例的圆形标签与封条由 `src/scene/label.js` 映射，外侧圆环略去底部小字。礼盒默认展开并展示全貌，可随时切换特写。定制器、装箱、商品相册和目录动效只在盒盖外侧显示标志，内衬留白，罐盖标签独立显示。首页四张产品卡中的第三张保留原宣传图。切换包装、复位或导出询价图时，镜头会完整容纳盒盖、内托和盒底。

`src/scene/gesture.js` 在模型至少有一半进入视窗时，显示 2 秒手势示意，操作后立即隐藏。完全离开视窗后再次滚入会重新提示。启用减少动态效果时只显示静态手势。颜色仅供预览和询价，实物以供应商确认信息为准。

[常见问题中的罐体结构示意](http://127.0.0.1:4177/#faq)位于采购指南链接下方，由 `src/scene/anatomy.js` 控制。向下滚动页面时，罐盖先抬起，密封圈随后展开。向上滚动则反向合拢。桌面端依据右侧问答列表的顶部位置计算进度，单列布局依据模型在视窗内的位置计算。启用减少动态效果或无 WebGL 时显示静态分解图。首页的低品质罐对比模型单独加入侧壁起伏和粗拉丝，优质罐沿用原模型。

构建时只从 public 读取原始轮播图，使用 sharp 将同分辨率的 WebP 写入 dist。四图合计上限为桌面版 750 kB、竖版 560 kB。首页定制预览图延后到接近该区时加载。滚动章节基础布局在 `public/styles/home.css` 中，`public/chapters.css` 与印刷对比样式一同加载。

`src/scene/display.js` 在浏览器报告节省流量、内存不超过 4 GB 或处理器并发数不超过 4 时，限制实时画布约为 82 万像素，高清导出保持原分辨率。

Three.js 由 esbuild 打包为独立的 `packing.js`。首页首屏使用同一 Blender 场景分别拍摄的横版和竖版透视图。首页在接近定制区、对比区、装箱区、常见问题中的结构图或打开定制询价单时加载模型。定制详情页先显示模型预渲染图，随后异步加载 3D。滚动装箱仅在接近视窗时初始化。其他产品页通过 `public/assembly.js` 在展示区接近视窗时加载。`public/product.js` 联动规格、箱数与相册。空罐和礼盒页在桌面滚动相册时吸附右侧信息，窄屏、低矮窗口或减少动态效果时使用可左右滑动的相册。单击图片可查看全屏大图并再次放大，左右箭头切图，Esc 关闭。选择空罐规格或点击「3D 预览」显示模型。`src/scene/compare.js` 在同一相机下同步渲染两只黑金罐。左侧是 Fine Caviar 示意字样，右侧使用 TinCaviar 标志。两边金框、分隔线与文字基线对齐。`public/compare.js` 处理鼠标悬停、触屏和键盘放大。支持 WebGL 时，放大镜用同一个渲染器局部重绘，否则从两张预渲染图取样。拖动罐身可同步旋转，拖动分隔线可改变两种印刷的显示比例。点击播放按钮旋转一周，再次点击暂停。普通模式随页面滚动，系统设置减少动态效果时可以手动选步骤。缺少 WebGL 2 时显示本地渲染的首帧或产品照片。验收时检查正反向滚动、四个步骤、相册和模型切换，以及更改颜色或服务选项后询价表中的备注。

## 搜索意图与页面

以下为原始英文检索词与目标页面的对应关系，用于后续多语言配置。涉及工厂、食品接触和环保的内容以核验资料为主。

| 页面 | 目标检索词 |
| --- | --- |
| 首页、/caviar-tins/ | Caviar tins · Caviar packaging · Professional caviar packaging |
| /caviar-tins-china/ | Caviar tins supplier China · Caviar packaging China · Buy caviar tins from China · Caviar tins exporter China · Metal caviar packaging China |
| /caviar-tins-china/、/about/ | Caviar tins manufacturer China · Caviar tins factory China · Caviar packaging factory China · Food-grade caviar tins |
| /empty-caviar-tins/、/vacuum-caviar-tins/ | Empty caviar tins China · Vacuum caviar tins China |
| /original-caviar-tins/ | Original caviar tin OT |
| /custom-caviar-tins/、/printed-caviar-tins/ | Custom caviar tins China · Custom caviar tin with logo · Custom printed caviar tins |
| /oem-caviar-tins/ | OEM caviar tins China · Private label caviar packaging |
| /wholesale-caviar-tins/ | Wholesale caviar tins China · Bulk caviar tins from China |
| /caviar-packaging-machines/、/caviar-repacking-equipment/、/caviar-tin-opener/ | Caviar tin sealing machine China · Caviar repacking equipment · Caviar tin opener |
| /distribution/ | Caviar packaging worldwide shipping |

## 独立静态前端的上线配置

1. 在构建时用 `SITE_URL` 指定唯一正式地址，默认 `https://tincaviar.com/`。如选择 LuxurEat.cn 下独立栏目，可配置 `https://luxureat.cn/tincaviar/`。选择一个规范地址，核对原 Shopify 商城、政策链接和各地区网址。将 `src/serve.mjs` 中适用的别名重定向映射到正式服务器，子目录部署时保留栏目根路径。
2. 正式环境使用 `dist/` 静态文件，并在域名根目录合并 robots.txt 的站点地图声明。预览服务仅监听本机，响应带有 noindex，不可用于正式发布。上线后核对规范网址、站点地图和海外访问。
3. 如使用 Search Console 的 HTML 标记验证，将真实验证值设置为 `GOOGLE_SITE_VERIFICATION` 再构建。部署后在对应网站资源完成验证，提交 sitemap.xml。
4. 统计默认关闭。`GA_MEASUREMENT_ID` 用于配置实际 GA4 数据流。启用前核对隐私说明并关闭自动外链及表单采集，避免询价文本进入报告。在正式 HTTPS 域名经用户同意后才加载统计。站内事件记录页面、询价步骤及联系方式类别，点击发送不代表邮件已送达。
