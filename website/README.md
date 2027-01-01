# TinCaviar 网站维护

网站采用 Vue 3 组件和 Node.js 预渲染。浏览器直接读取 HTML，无需加载 Vue 运行时。esbuild 按页面压缩样式和交互，搜索与询价在首次打开时加载。

日常内容在 **WordPress → TinCaviar** 中管理，保存后直接生效。参阅[后台编辑图解](docs/wordpress/README.md)和[插件安装与迁移](MIGRATION.md)。下文介绍源码、初始内容和独立静态前端的维护。

## 本地预览

在这个目录使用 Node.js 22.15+ 或 24 LTS。新环境先执行 `npm ci`，再用 `npm start` 构建并启动 [本地预览](http://127.0.0.1:4177/)。已有服务运行时，修改前端后执行 `npm run build && node src/check.mjs` 并刷新浏览器。更改邮件服务或服务端 PDF 模板后请重启服务。每次更新同一个 `dist/`。请编辑源码，不要直接修改构建结果。

`npm test` 检查询价邮件、附件与重试，并检查已生成的标题、描述、H1、规范网址、JSON-LD、图片替代文本、站内链接和锚点、站点地图、规格与 CSV，并检查首页 HTML 直接引用的 CSS 与 JS 是否合计低于 32,000 字节。图片、字体和动态加载的资源另计。人工复查时请在手机及桌面测试导航、搜索、按箱换算、多规格询价、样品询价和中国服务入口。

使用 `npm run offline` 生成上级目录的 `TinCaviar-Studio-Preview.zip`，打包时使用系统的 `zip` 命令。解压后打开 `index.html`。离线版会将字体嵌入 CSS，保留许可文件。原商城、外部文章和邮箱功能需要相应的网络或应用支持。

## 内容和询价

- `src/components/Shell.vue` 管理站点导航和页脚，`src/content/site.mjs` 汇集路由、页面标题和描述，`src/render.mjs` 生成页面。首页与基础页在 `src/home.mjs` 和 `src/pages.mjs`。
- `src/content/formats.mjs` 定义标准规格和箱数，`src/adapters/shopify.mjs` 记录商城变体编号。规格、每箱数量、Shopify 变体须同步核对。规格表、询价、批发计算器与 CSV 共用这些数量。`estimateCents` 以欧分记录[商城](https://tincaviar.com/products/tincaviar-lattine-per-caviale)的参考箱价。空罐页与批发页根据箱价估算单罐成本与合计，结算和运费以原商城为准。
- `src/content/collections.mjs` 和 `src/content/briefs.mjs` 管理专业罐型、设备与配件。31 个产品详情页各有独立的产品编号，礼盒同时出现在两个目录。[设备与配件](http://127.0.0.1:4177/machines-accessories/) 包含 5 组 15 项。在源码中新增初始询价产品时，同步核对目录、相册、询价编号、相关推荐和 `src/check.mjs` 中的产品总数。125 g 和 200 g 仅接受询价。取得供应商文件前，保留特殊型号、颜色、内涂层、尺寸、定制起订量和交期的询价状态。不要把参考图、品牌概念图或渲染图当成型号实拍。图片出处见 [ASSETS.md](ASSETS.md)。
- `src/content/trade.mjs`、`src/components/Trade.vue` 和 `src/content/guides.mjs` 管理中国服务、出口、批发和采购指南。当前整站使用意大利语，保留原路由和同一个 `dist/`。目录入口 `/caviar-tins/` 与旧链接 `/caviar-tins/#all` 均从顶部开始，默认选中 Tutti。旧入口 `/zh/` 指向首页，中国服务页为 `/caviar-tins-china/`。
- `src/content/sections.mjs` 定义首页产品系列与批发服务的顺序、图片和文字。`Shell.vue` 与 `Series.vue` 共用相同的锚点。桌面和手机共用左侧菜单。点击“罐型与礼盒”“设备与配件”“批发服务”的标题可直达各组的“全部”，批发服务指向首页的 `#wholesale` 概览。点击右侧加号或用键盘聚焦后按空格可展开子菜单，当前分类和展开的主菜单会高亮。前两组分别读取 `src/content/collections.mjs` 的 `tinLinks` 和 `equipmentLinks`，同时生成目录页的六组罐型筛选、五个设备与配件分类页。两版目录共用正方形商品图、分类导航和页头排版。各类别的 `summary` 包含两行意大利语用途介绍。点击分类或直达分类链接会从页顶显示，只有「Scegli la confezione」定位到下方 3D 区块。首页「La precisione in ogni dettaglio」的三图在手机上也保持同一行。罐型目录中的“规格表”从分类栏和抽屉打开同一弹窗，关闭时保留分类和滚动位置。空罐页的规格表与弹窗均读取 `src/pages.mjs` 的 `formatChart`。`public/menu.js` 在首次展开时加载，桌面端悬停或用键盘聚焦菜单项即可浏览配图。首页首屏由 `src/home.mjs` 与 `public/styles/home.css` 管理，按屏幕比例切换横竖构图，四张图每 4.2 秒切换一次，图片解码完成后同步切换标题与链接，支持暂停、箭头、键盘与触屏滑动。切出标签页、开启对话框或离开首屏时暂停计时。系统启用减少动态效果或浏览器开启省流量时默认暂停轮播。
- `public/stories.js` 依据原生滚动位置同步首屏视差、系列大图、介绍和分段进度条。开启减少动态效果后，系列恢复普通图文流。
- 商品卡在鼠标悬停或键盘聚焦后才加载动画。`studio/hover.mjs` 将 24 帧按 6 列 4 行打包，`src/turns.mjs` 在构建时从原图生成 6 段 WebP。静态封面是第 0 帧，第一段包含第 1 至 3 帧，其余每段 4 帧，单帧保持 1024 × 1024。`public/assortment.js` 在桌面端先缓冲至少 7 帧，按下载速度调整开始时间和播放节奏。前半程最多同时请求两段。第 11 帧解码后，如果动画已经起转，就并行加载余下部分。仍需缓冲时，先取第 16 至 19 帧，再取第 20 至 23 帧。对同源 HTTP 图片，浏览器分别按最后两段的实际下载速度和各自的播放时间判断能否提前起转。没有可靠进度时仍按解码结果播放。移开鼠标时停止追加请求并倒放。如果上一张商品卡还没起转，移到另一张卡时会取消上一张的下载。开启减少动态效果时只取最后一段。分段加载失败时回退到整图，`src/scene/imprint.js` 按原始帧号叠加印刷图。触屏滑动沿用单张细节图。
- 3D 定制页先加载预览图和模型。下方画廊与样品图由 `public/product.js` 在模型画出第一帧后加载。提前滚动、打开画廊、跳转锚点、模型不可用或等待满 6 秒时会立即放行图片。
- `public/site.js` 在内容接近视窗时加载样式。跳转到页内锚点时，会先排好前面的章节。搜索与询价面板首次使用时加载。
- `src/network.mjs` 在首页和配送页复用原站世界地图。城市定位以原图的 1500 × 844 像素为基准，纽约和罗马提供备货咨询，上海入口跳转中国采购。`public/network.js` 处理光斑、路线、焦点和各地服务说明。
- `src/dining.mjs` 为首页和指南页提供 7 篇原站文章的封面图、意大利语导读及意大利语原文入口。`public/dining.js` 匀速循环滚动，鼠标移入或键盘聚焦文章时暂停，离开后从原位置续播，也可手动暂停、滑动或按箭头翻页。两处轮播离开可视区域时自动暂停，启用减少动态效果时可手动播放。首页的常见问题与联系页共用 `src/content/sections.mjs` 中的 FAQ。
- `src/quote.mjs` 与 `public/quote.js` 负责选择商品、规格、数量和产品备注。定制器从「Richiedi un preventivo」直接进入产品清单。单品和多品共用「Prodotti → Contatti → Conferma」三个步骤。确认页可返回修改产品或联系人，点缩略图可核对完整效果图。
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

[首页定制区](http://127.0.0.1:4177/#designer) 和 [定制页](http://127.0.0.1:4177/custom-caviar-tins/) 共用七组折叠选项。页面由 `src/components/Designer.vue` 生成，`public/designer.js` 负责加载场景，`src/scene/editor.js` 处理输入。编辑器、保存项目和询价服务共用 `src/workshop/options.js` 中的选项、默认值和长度限制。

| 选项 | 预览和询价范围 |
| --- | --- |
| Materiale | [马口铁](http://127.0.0.1:4177/custom-caviar-tins/?material=tinplate)和[铝](http://127.0.0.1:4177/custom-caviar-tins/?material=aluminium)可切换。传统卷边、真空压槽和易开拉环保持同一图样尺寸和中心位置，拉环会遮住下方图案。实际封口方案按需求确认 |
| Formato | 八种标准规格及按需提供的 125 g 和 200 g。特殊规格不按标准整箱计算 |
| Colore e finitura | 金、银、黑及自选色可预览，品牌色号写入询价 |
| Logo e grafica | 选择罐盖、罐身或两处同时印刷时，分别切换到俯视、侧视或同时可见两面的视角。罐身可另加文字 |
| Testi ed etichette | 直接印刷或圆形贴标，支持底色、边框、品牌、品种、环形文字、净重、整条封条和双侧封条。封条可印文字和罐身 Logo，按贴合路径的实际弧长拆下，移至罐旁后开盖，合盖后沿相反路径贴回 |
| Cofanetto e accessori | [礼盒](http://127.0.0.1:4177/custom-caviar-tins/?gift=1)可沿用罐装标识、独立设计或留白。独立设计可另外上传 Logo，选择原色或单色、添加文字、调整大小和盒面颜色。标准内托以黑色绒面示意，定制内托以象牙白配金边示意。钥匙和贝母勺并列平放，定制开槽按配件下沉部分轮廓收紧。贝母勺复用 `public/models/pearl-spoon.js` 的模型 |
| Altre personalizzazioni | 批次、日期、CITES 预留区及其他要求写入询价 |

选中礼盒后，编辑罐子会单独显示罐子。返回「Cofanetto e accessori」可查看整套包装。整套包装可在定制器和高清导出中查看。询价清单、PDF 和邮件逐项展示单罐与空礼盒。已定制条目显示可放大的专属预览，示例商标不会印在定制罐上。默认方案保留原始示意图。点击「Azzera tutto」可重置当前草稿和跨页共用的罐装 Logo，在下一次编辑前点击「Annulla」可恢复。已保存的项目和询价条目不受影响。

[首页订阅区](http://127.0.0.1:4177/#newsletter) 紧接定制区，邮箱表单提交到 `src/adapters/shopify.mjs` 配置的 Shopify 订阅入口。本地检查时可验证邮箱格式和表单字段，无需实际订阅。

规格数据来自 Prestige 折页第 4 页，记录在 `src/content/dimensions.js`。`src/scene/formats.js` 以 30 g 为基准，按所选毫米尺寸计算模型直径与高度。取景随画面调整。定制预览、空罐选型、装箱和询价效果图共用闭盖比例。`npm test` 测量马口铁、铝罐和礼盒示例金属外壳的三轴包围盒，核对全部十种尺寸。工艺、颜色、起订量和价格以报价为准。

「360°」可拖动观察模型和开合盖子。「Dall’alto」与「Profilo」分别显示罐盖和罐身的正交投影。「Esterno」显示礼盒外盖。右上角进入全屏，按 Esc 或点关闭可回到原位。俯视罐盖时，拖动或按方向键移动 Logo，Shift 加方向键可加大步长，Home 居中。使用滑杆调整大小和旋转角度。「Centra」保留尺寸和角度，「Ripristina」恢复初始布局。询价记录相对印刷半径的水平和垂直偏移，向右、向下为正，旋转角度顺时针为正。

`src/scene/read-logo.js` 在浏览器中读取 PNG、JPEG、WebP 及静态 SVG，每份上限 8 MiB。前三类保留原始文件内容，静态 SVG 转为透明 PNG。罐装 Logo 存在 IndexedDB 中，位置、比例、角度和印色通过 localStorage 同步到其他页面。独立礼盒图案仅跟随当前设计、保存项目及对应的询价条目。取消礼盒或改回共用标识后，独立图案可在本地恢复，询价内容会排除未启用的图案与文字。浏览器不支持 WebGL 时，可以按文字规格询价。

### 保存、高清图片与询价袋

- 选择礼盒时，「Lista preventivo」、PDF 和邮件分别列出罐子和礼盒，注明需分别报价。两项共用一个可编辑项目，数量和备注可以不同。礼盒数量默认跟随罐子，手动修改后单独保存。罐子一行展示罐盖与罐身，礼盒一行只展示空盒内托、选配件和盒盖外观。邮件中的效果图和 Logo 按各自的清单项编号。
- 两行都有「Personalizza」。罐子行打开单罐，礼盒行打开带配件的空盒，点击「Esterno」查看盒盖。「Ripristina」恢复该行上一次保存的内容。「Aggiorna la lattina」或「Aggiorna il cofanetto」仅更新当前行并重绘组合效果。礼盒沿用罐装标识时会保留原来的图案或文字，若要改用新标识，在礼盒编辑器中再次点击「Logo della lattina」。罐子克重与礼盒适用规格分别保存，若两者不一致，礼盒规格会提示核对适配性。
- 每行的「Rimuovi」只删除该行。「Annulla」可以撤销最近一次删除。保留项可继续定制，数量和备注随该项保存。PDF 和邮件仅列出保留项，配独立效果图。若只保留礼盒，图中展示空盒内托和外盖，沿用罐装 Logo 的礼盒会保留该图案作为礼盒附件。单独保存的项目不受清单删除影响。

- 「Salva progetto」保存独立项目。保存后刷新当前链接可恢复，或从「Progetti salvati」重新打开、下载 PNG、加入清单或删除。更新项目不会覆盖先前加入清单的副本。用清单内的「Personalizza」修改原条目并保留数量和备注。
- 「Esporta in HD」可分别选择「Solo lattina」单罐、「Solo cofanetto」带内托和所选配件的空礼盒与「Cofanetto con lattina」整套包装。另有当前视角、开盖、合盖、俯视、侧视及礼盒外盖。单张 PNG，多个视角 ZIP。罐体为 2560 × 1920，礼盒为 2048 × 2560。罐身印刷或带定制图案的礼盒会在询价图中同时展示多个视角。所有项目成图、下载及询价效果图均由 `src/scene/showroom.js` 在右下角合成独立的 TinCaviar 标志。导出视图不包含独立原稿。
- 页眉的「Preventivo」显示询价条目数。定制器可直接加入清单，其他商品从「Richiedi un preventivo」选择规格和数量，按「Aggiungi alla richiesta」。只有标准空罐按整箱换算，定制和特殊规格按需询价。箱数上限为 9,999,999，件数上限为 999,999,999。选填数量可以留空。已改名的产品自动使用新编号，未识别的旧条目保留原编号并可单独移除。定制预览等待 8 秒后可先按文字规格加入清单，高清导出等待上限为 20 秒。
- 访客清单由 `src/workshop/storage.js` 存在当前浏览器的 IndexedDB。换设备、浏览器或访问地址后，访客清单相互独立。清除对应站点数据会删除本机清单。清单和项目的预览图及 Logo 以 ArrayBuffer 和文件信息存入原数据库，读取时还原，兼容旧版直接保存的 Blob 和 File。
- WordPress 版的「Lista preventivo」提供登录和退出入口。登录后，`src/workshop/account.js` 通过同源接口同步当前账户的清单、数量、备注、定制规格、效果图和使用中的 Logo。重新打开清单会读取最新版。访客清单留在原浏览器，退出后恢复，不与账户清单自动合并。联系人、「Progetti salvati」和编辑器上次使用的 Logo 按账户分开保存在本机，不随清单跨设备同步。同步需要联网，版本冲突时请重新打开清单。部署和数据备份见 [WordPress 说明](MIGRATION.md)。
- `src/workshop/panel.js` 管理抽屉和编辑，`order.js` 计算数量。`files.js` 在 PDF 或 ZIP 下载时加载。PDF 包含统一的联系信息、采购要求、逐项规格、定制效果图和标准罐装箱汇总。点「Rivedi la richiesta」进入确认页，展开「Altre opzioni」可查看邮件正文、逐个下载附件，或下载 UTF-8 的 .txt 正文和 .eml 草稿。草稿含清单 PDF、每项定制商品的 3D 效果图和实际启用的 Logo。请用 Mail 或 Outlook 等邮件客户端打开 .eml 查看附件。直接用文本编辑器查看时，附件部分仍是 Base64 编码。

### 本地测试与正式发信

- `npm start` 运行 [本地预览](http://127.0.0.1:4177/)，预览服务以 `preview` 模式响应 `/api/quote`。填写姓名、目的国家和邮箱或电话，在确认页点击「Simula invio」后，邮件只保存到本机的 `.local-mail/<询价编号>.eml`，不会连接 SMTP 或对外发送。测试请用虚构联系人，按需清理本地文件。如需只核对静态站点，可用 `npm run build && node src/check.mjs`。
- GitHub Pages 和离线版不访问发信接口。点「Continua ai contatti」后，姓名和目的国家必填，邮箱或电话至少填写一项，填写的联系方式均需有效。电话区号默认选中意大利（+39），可手动切换或粘贴带国际区号的完整号码。公司和备注选填。填完后点「Rivedi la richiesta」核对附件。支持分享所选文件的设备可点「Copia indirizzo」复制收件地址，再点「Condividi richiesta」，选择邮件应用并填写收件地址、确认发送。系统分享会提供正文、PDF、效果图和实际使用的 Logo，各应用对正文和附件的处理可能不同。分享完成无法证明对方收到邮件。不支持文件分享时可下载完整 .eml，或逐项下载文件后手动添加到邮件。「Apri e-mail senza allegati」只会预填收件人和文字。
- 其他部署的「Lista preventivo」在后台通过同源 `api/quote` 检查投递模式。用户填完姓名、目的国家和邮箱或电话，在确认页点击「Invia richiesta」才会提交整单规格、效果图及 Logo。加入清单不发信。服务端校验各项数据和图片后自行生成 PDF 附件，与网页「Scarica PDF」共用 `src/workshop/pdf-layout.js` 模板。请保留 `public/images/tincaviar-pdf26.png`，并在服务器安装所需语言的字体，如 Noto Sans CJK。接口不可用时提供与静态预览相同的操作。
- 正式收件使用独立的 `npm run mail` 服务。只在服务器环境变量或项目根目录的私有 `.env` 配置下表参数。该文件不进入构建目录。发件地址须为服务商允许使用的地址。发送失败时页面保留草稿，收件服务器接受后才返回成功。同一进程内相同请求标识防重复 1 小时。

| 参数 | 用途 |
| --- | --- |
| `SITE_URL` | 与构建所用正式 HTTPS 地址一致，默认 `https://tincaviar.com/` |
| `SMTP_HOST`, `SMTP_PORT` | 服务商的 SMTP 主机及端口，587 用 STARTTLS，465 用 TLS |
| `SMTP_USER`, `SMTP_PASS` | 邮箱服务商提供的账户和应用密码 |
| `SMTP_FROM` | 已验证的发件邮箱 |
| `QUOTE_CATALOG` | 静态站默认 `static`。WordPress 设置为 `wordpress`，并显式配置包含子目录的 HTTPS `SITE_URL` |
| `QUOTE_TO` | 静态站的业务收件邮箱，默认 `info@tincaviar.com`。WordPress 模式使用全站设置中的业务邮箱 |
| `PORT` | 邮件服务监听的本机端口，默认 4178 |

WordPress 部署时，同步更新邮件服务并保留请求中的 `?catalog=wordpress`。服务端从 `SITE_URL` 下的 `wp-json/tincaviar/v1/quote-catalog` 读取当前已发布的产品、箱规与收件邮箱，邮件和 PDF 使用同一份数据。该接口应允许邮件服务访问并绕过缓存。目录模式不一致或读取失败时暂停发送，以免使用旧信息。

静态站继续由 Web 服务器托管 `dist/`。两种部署都需同源转发 `/api/quote` 的 GET 和 POST 到本机邮件服务。若部署在子目录，转发该目录下的 `api/quote` 到同一后端路径。保留 Origin，覆盖 X-Real-IP，关闭请求缓存，反向代理的请求上限设为 25 MiB。整单最多 100 条，单张图不超过 8 MiB，全部附件合计最多 24 MiB，另留 32 KiB 给表单字段和分隔符。已定制项目缺少预览图时须重新生成并更新清单。SMTP 服务商需要能接收含 MIME 编码的完整邮件。缺失配置时发信服务拒绝启动，单独上传静态文件可复核并下载草稿。示例 Nginx 配置如下。

```nginx
location = /api/quote {
    client_max_body_size 25m;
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
