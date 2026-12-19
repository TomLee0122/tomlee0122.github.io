# 网站视觉改造审阅记录

日期：2026-10-04。范围：第一轮现代简约视觉改造；全部改动留在本地，未提交或推送 GitHub。

## 网站结构与现有功能

这是直接包含 Minimal Mistakes 4.26.2 主题源码的 Jekyll 网站，不依赖远程主题文件。

| 位置 | 用途 |
| --- | --- |
| `_config.yml`、`Gemfile`、主题 gemspec | 网站配置、Ruby/Jekyll 依赖和插件 |
| `index.html`、`_pages/` | 英文首页、中文首页、研究/学术/个人博客列表、分类归档、简历 |
| `_posts/` | 19 篇中英文博客和研究文章；本轮未修改任何文章 |
| `_data/navigation.yml`、`authors.yml`、`ui-text.yml` | 主导航、作者资料和界面文案 |
| `_layouts/` | 首页、归档、文章等页面骨架 |
| `_includes/` | 导航、作者侧栏、文章列表、目录、搜索、页脚等组件 |
| `assets/css/main.scss`、`_sass/` | 样式入口、主题和自定义样式 |
| `assets/images/`、`assets/js/`、`assets/pdf/` | 图片、交互脚本、研究/简历 PDF |
| `_site/`、`.jekyll-cache/` | 本地构建产物与缓存；不属于发布源代码 |

主要功能：作者侧栏与内容双栏布局、响应式菜单、移动端 Follow 菜单、Lunr 搜索、深浅色切换和偏好记忆、中英文内容、MathJax 数学公式、照片画廊、地图、折叠目录/内容、文章大图、代码复制。

配置启用的插件：`jekyll-paginate-v2`、`jekyll-sitemap`、`jekyll-gist`、`jekyll-feed`、`jekyll-include-cache`。分页设置为每页 4 篇，但当前首页展示个人介绍和 News，未包含文章分页循环。评论、分享、相关文章和统计分析当前关闭。

## 本轮每个改动点

| 文件 | 改动与目的 |
| --- | --- |
| `_sass/minimal-mistakes/_modern.scss`（新增） | 将本轮视觉覆盖集中放在最后一层，方便审阅与调整，保留原主题及历史自定义样式文件。 |
| 同上：配色 | 使用浅灰绿背景、白色表面、深色正文和蓝绿色强调色；深色模式具有对应配色、边框与阴影。 |
| 同上：排版 | 调整字号、标题粗细、段落行距与阅读留白；桌面正文不再放大到 22px。 |
| 同上：布局 | 列表页利用原先保留的右侧空白；统一内容最大宽度及桌面/手机边距。文章的宽屏、数学与画廊布局仍由原模板负责。 |
| 同上：导航与页脚 | 页眉和普通页脚改为干净的纯色表面、细边框；保留 Chicago 文章原有的专属照片页脚。搜索和主题按钮变为圆形。 |
| 同上：作者资料 | 增加圆角、细边框、轻阴影与留白；保留你原创的蒙德里安背景，增强遮罩以降低视觉干扰；取消资料卡整体透明度，保持文字和头像清晰。 |
| 同上：首页 | 个人介绍放入柔和的圆角表面；调整照片间距和手机排布；细化分隔线，统一 News 与实习提示样式。 |
| 同上：标签导航 | Travel、Minimax 等标签导航改为自动换行的胶囊按钮，保留原有锚点和数量。 |
| 同上：文章卡片 | 20px 圆角（手机 16px）、细边框、轻阴影；悬停轻微上移并淡入相关图片。文字上方有渐变遮罩；摘要里的装饰文字用 CSS 统一为次要文字色，改善深浅色模式的对比。 |
| 同上：交互可用性 | 键盘聚焦同样显示图片，添加可见焦点；触屏无需悬停即可阅读和点击内容；修正移动端 Follow 菜单的层级与表面、深色导航菜单悬停色；尊重减少动画偏好，打印时移除背景图片和阴影。 |
| `assets/css/main.scss` | 在主题导入前统一系统无衬线字体栈，包含中文字体回退；最后导入新样式。未增加远程字体下载。 |
| `_layouts/single.html` | 移除原来对整个文章页面强制使用 Times New Roman/宋体的内联规则。中文字体别名在新样式中保留；数学与代码的专门字体未修改。 |
| `_layouts/archive.html` | 中英文首页的可见主标题改为作者名字，并显示原有副标题；页面配置标题、正文和 SEO 标题保留。其他归档标题保留。 |
| `_includes/archive-single.html` | 为统一的文章列表组件添加卡片、装饰图片、正文和摘要容器。标题、链接、元信息、grid teaser 与原有摘要转换/截断逻辑保留。 |
| `_data/post-card-images.yml`（新增） | 集中管理列表背景图。使用文章 slug 匹配中英文旅行文章，共用相应的轻量封面；研究/学术文章使用数学几何图。 |
| `assets/images/cards/`（新增） | 5 张旅行封面预览 JPG 和 2 张原创 SVG：`default.svg` 等高线图、`mathematics.svg` 数学几何图。不覆盖任何原图片。 |
| `_includes/masthead.html` | 搜索与主题按钮采用内联 SVG；主题按钮增加按钮类型、状态及读屏标签。无需图标字体即可显示这两个图标。 |
| `assets/js/my_script_3.js` | 与新 SVG 按钮配合，更新深浅色状态和读屏标签；继续使用已有 `darkMode` 偏好，支持系统主题变化与存储不可用的情况。 |
| `assets/js/my_script_1.js` | 修复原脚本在 jQuery 加载前使用 `$` 的错误；移动端 Follow 菜单改用原生事件，避免和主题的旧处理器重复切换，支持点空白处或 Escape 关闭，并同步展开状态。 |
| `assets/js/_main.js`、`main.min.js` | 为主题标题锚点功能增加正文容器存在检查，修复首页/归档页没有 `.page__content` 时的错误；源码和实际加载的脚本同步。 |
| `_config.yml` | `masthead_title` 设为简洁的 `Yikun Li`（站点完整标题保留）；将此审阅文件加入 Jekyll 排除列表，避免它成为公开页面。 |
| `DESIGN_REVIEW.md`（本文件，新增） | 记录网站结构、全部改动、素材替换方式、预览方法和验证结果。 |

保留：所有 `_posts/`、`_pages/`、`index.html`、原有导航链接和素材文件均未改动。开始任务前已有的 `.gitignore` 修改也未改动。

## 背景图片与后续替换

图片淡入通过装饰层透明度实现，过渡约 550ms，不新增文章卡片 JavaScript。卡片初始为纯色；悬停/聚焦时显示图片和渐变遮罩。摘要本来已有的图片仍保留。

选图优先级：文章 `card_image` → `header.teaser` → `my_wide_image.src` → `header.image` → 数据文件映射 → `default.svg`。若已有大图与映射的 `source` 相同，自动采用轻量缩略图；显式设置 `card_image` 或 teaser 时直接尊重该设置。

已有旅行封面：Chicago、Alaska、Japan、Guatemala、Thailand。Seattle 与麻将文章暂用等高线默认图；研究与学术文章使用数学图。照片预览最长边 1200px，总计约 519KiB；Chicago 保留全景比例，其他为 1200×720。两张 SVG 各约 1.6KB。

以后可以在某篇文章的 YAML front matter 增加：

```yaml
card_image: /assets/images/cards/your-image.jpg
```

也可以只修改 `_data/post-card-images.yml` 中对应 slug 的 `image`，不改博客文件。旅行图的映射同时含 `source`，替换该 `image` 即可。slug 使用文件名去掉日期和扩展名后的原大小写，例如 `Japan-Tour-Plan_EN`。

## 本地预览与环境说明

预览地址：<http://127.0.0.1:4000/>。

本机沙盒中的 Ruby 对用户目录下的绝对路径 glob 返回空结果，导致原命令出现 `Jekyll::Filters::URLFilters` 加载错误。临时 launcher 仅在当前进程修正 glob，不修改 gem、依赖和网站配置，位于已被 Git 忽略的 `.jekyll-cache/runtime/jekyll-local.rb`。

```powershell
# 本次运行的服务器关闭自动监听；源文件修改后手动构建。
bundle exec ruby .jekyll-cache/runtime/jekyll-local.rb build
bundle exec ruby .jekyll-cache/runtime/jekyll-local.rb serve --port 4000 --no-watch

# 普通环境继续使用原命令。
bundle exec jekyll serve --port 4000
```

浏览器连接工具没有可用会话，因此本轮采用专用临时配置的本地无头 Edge 检查页面；不使用你的浏览器个人资料。脚本、截图和测试报告位于被 Git 忽略的 `.jekyll-cache/visual-review/`。

## 验证结果

- Jekyll 构建成功；JavaScript 语法检查和 `git diff --check` 通过。原有 Sass 弃用警告与“首页未启用分页”的提示不影响构建。
- 已检查中英文首页、个人/学术/研究列表的桌面与手机画面（1440×1000、390×844），列表和首页未出现横向溢出或本地图片缺失。
- 卡片桌面圆角 20px、手机 16px；背景图片在静止时透明度为 0，悬停和键盘聚焦时为 1；实际旅行照片淡入也已检查。减少动画偏好生效，触屏保持无需悬停的可读状态。
- 深浅色按钮状态、标签和刷新后的偏好记忆通过；移动端导航、Follow 单次展开/点空白关闭/Escape 关闭、搜索结果与 Escape 退出通过。
- 最后一轮确认 Follow 菜单位于卡片上方且具有不透明背景，深色导航悬停文字与背景对比正常；真实 Tab 键可聚焦文章链接，显示 2px 焦点边框并淡入图片。
- 实际点击卡片成功进入 Japan 旅行文章与 exponential-regression 研究文章；旅行目录可正常展开。
- 最终首页与个人列表检查未出现 JavaScript 控制台错误；本轮修复了原有的两类脚本错误。
- `_posts/`、`_pages/`、`index.html` 与导航数据的 Git diff 为空；原图片文件保留；此审阅文件未出现在 `_site/` 中。

自动检查为保持一致性屏蔽了远程 CDN，因此外部图标字体、MathJax 和远程画廊资源没有做网络加载验证；原有引用均保留。Japan 英文旅行文章已有 6 个空图片占位和 1 个不存在的 `2025-06-22 110128.webp` 引用，本轮没有修改这些博客内容。

本地截图：

- [首页（桌面）](.jekyll-cache/visual-review/final-home-desktop.png)
- [首页（手机）](.jekyll-cache/visual-review/final-home-mobile.png)
- [旅行卡片悬停效果](.jekyll-cache/visual-review/final-photo-hover.png)
- [深色卡片效果](.jekyll-cache/visual-review/final-photo-hover-dark.png)

完整自动检查证据保存在同目录的 `before-report.json`、`after-report.json`、`detail-report.json`、`final-report.json`、`smoke-report.json`、`final-css-report.json` 和 `keyboard-report.json`，仅留在本地。

## 可留到下一轮的方向

1. 为 Seattle、麻将和每篇研究文章挑选更具体的卡片封面。
2. 若希望不同设备字体完全一致，可以加入小体积、许可明确的自托管字体。
3. 统一长旅行文章中散落的内联标题、色彩和图片排版；这涉及更多细节，留待你确认首轮风格后处理。

## 后续改动：浅色、深色、跟随系统三种模式

根据后续要求，将右上角原先的深浅色按钮改为三选一菜单。界面沿用网站的英文文案：**Light、Dark、Follow system**。按钮分别显示太阳、月亮、显示器图标，勾选标记表示当前模式。

| 文件 | 本次改动 |
| --- | --- |
| `_includes/masthead.html` | 增加三种主题选项、系统模式图标和单选菜单语义；按钮维护菜单展开状态及当前主题标签。 |
| `assets/js/my_script_3.js` | 保存 `themeMode`（`light`、`dark`、`system`）；兼容旧 `darkMode` 偏好。新访客默认跟随系统；系统变化时实时更新，手动模式保持固定。同步原有 `body.dark-mode` 样式、原生控件配色和选中状态；支持菜单键盘操作、Escape/点空白关闭及其他标签页偏好变更。 |
| `_sass/minimal-mistakes/_modern.scss` | 添加主题菜单的圆角、表面、阴影、选中勾和悬停状态；按钮图标按选择的模式显示，手机菜单在屏幕范围内展开。 |
| `DESIGN_REVIEW.md` | 补充本次主题功能、兼容方式和验收结果。 |

选择 **Follow system** 后会清除旧的手动 `darkMode` 值，避免旧偏好阻止自动切换；新的 `themeMode=system` 保留当前选择。选择 Light 或 Dark 时会同时更新旧偏好，兼容此前的网站版本。存储不可用时，当前页面仍可切换并实时跟随系统。

验证：Jekyll 构建、JavaScript 语法检查和 diff 检查通过。独立本地 Edge 的 **27 项主题行为检查**通过，包括系统深浅色实时变化、手动覆盖系统、刷新与跨页面记忆、旧偏好兼容、方向键/Enter/Home/End/Tab/Escape、菜单外点击关闭、320px/390px 手机菜单及存储不可用。无 JavaScript 错误或横向溢出。

本次使用临时自动关闭的测试端口，没有额外启动 4000 端口服务，也未提交或推送 GitHub。

本地证据：`.jekyll-cache/visual-review/theme-behavior-report.json`、`theme-report.json`。截图：[桌面深色菜单](.jekyll-cache/visual-review/theme-desktop-system-menu.png)、[桌面浅色菜单](.jekyll-cache/visual-review/theme-desktop-light-menu.png)、[手机菜单](.jekyll-cache/visual-review/theme-mobile-320-menu.png)。

## 后续改动：增强博客卡片与页面背景的区分

- `_sass/minimal-mistakes/_modern.scss`：新增独立的 `--card-surface` 变量。浅色模式卡片使用柔和灰绿色 `#e3ede7`（页面为 `#f6f8f7`）；深色模式卡片使用较明亮的深绿色 `#293c31`（页面为 `#141d19`）。仅文章列表卡片使用此变量。
- 图片的文字可读性遮罩原先始终覆盖卡片，会冲淡静止背景。现在遮罩默认透明，在鼠标悬停或键盘聚焦时与背景图一起以 550ms 淡入，移开后一起淡出；保留圆角、阴影和减少动画偏好。
- `DESIGN_REVIEW.md`：记录本次配色、遮罩调整及验证结果。

验证：Jekyll 构建与 diff 检查通过；独立本地 Edge 检查深浅色静止与悬停、键盘聚焦及 390px 手机共 6 种状态，并查看截图。静止时图片与遮罩透明，悬停/聚焦时均显示；无横向溢出或 JavaScript 错误。博客内容未改动，未提交或推送 GitHub。

本地截图：[浅色卡片](.jekyll-cache/visual-review/card-color-light.png)、[深色卡片](.jekyll-cache/visual-review/card-color-dark.png)、[手机卡片](.jekyll-cache/visual-review/card-color-mobile.png)。验证记录：`.jekyll-cache/visual-review/card-color-behavior-report.json`、`card-color-report.json`。

## 后续配色调整：淡暖灰米色卡片

按后续要求，将 `_sass/minimal-mistakes/_modern.scss` 的浅色 `--card-surface` 从灰绿色改为淡暖灰米色 `#eee8e0`，与页面冷色背景及侧栏原有的米色艺术块协调。深色模式同步改为暖灰色 `#35312c`。悬停图片渐变、圆角和阴影保持原有设置。

Jekyll 构建、diff 检查和 6 种卡片状态检查通过，已查看深浅色截图，截图与验证记录更新到上述路径。无横向溢出或 JavaScript 错误，未提交或推送 GitHub。

## 后续配色调整：提高浅色卡片的灰度

将 `_sass/minimal-mistakes/_modern.scss` 的浅色 `--card-surface` 改为接近中性的浅暖灰 `#e7e7e5`，减弱之前米黄色的色感，仍与页面背景保持区分。深色卡片继续使用 `#35312c`。当前配色以本节为准。

Jekyll 构建、diff 检查及原有 6 种卡片状态检查通过，已查看浅色截图；截图与验证记录更新到上述路径。无横向溢出或 JavaScript 错误，未提交或推送 GitHub。

## 后续动画调整：只保留卡片图片淡入

原先 `_modern.scss` 中图片和卡片 `::after` 遮罩分别从透明度 0 过渡到 1，均为 550ms。两层独立叠加会让图片在显现过程中又被越来越浓的遮罩冲淡，产生先显现后变淡的观感。

- `_includes/archive-single.html`：新增装饰容器 `.post-card__visual`，包含原有背景图片，容器标为 `aria-hidden`。
- `_sass/minimal-mistakes/_modern.scss`：将固定的文字可读性遮罩移到 `.post-card__visual::after`，图片与遮罩作为一个整体进行 550ms 淡入及 750ms 轻微缩放。鼠标悬停或键盘聚焦期间保持显示；退出后直接恢复纯色，不做淡出。打印时隐藏整个装饰容器，减少动画偏好仍生效。此前的纯色配色保持不变。
- `DESIGN_REVIEW.md`：记录原因、新行为与验证结果。本节动画设置取代前文的两层独立淡入/淡出说明。

验证：Jekyll 构建与 diff 检查通过；独立本地 Edge 分别在深浅色模式下逐帧采样约 950ms，确认整体透明度只增加并最终保持为 1，遮罩不单独变化，移开鼠标后立即回到纯色；键盘聚焦与 390px 手机检查通过。已查看深浅色悬停截图，无 JavaScript 错误或横向溢出，未提交或推送 GitHub。

本地证据：`.jekyll-cache/visual-review/card-hover-behavior-report.json`、`card-hover-report.json`。截图：[浅色悬停](.jekyll-cache/visual-review/card-hover-visible-light.png)、[深色悬停](.jekyll-cache/visual-review/card-hover-visible-dark.png)。

## 动画范围修正：保留移出时的淡出

用户澄清要求只去掉移入时图片显现后又变暗的阶段，并保留原有移出淡出。因此调整 `_sass/minimal-mistakes/_modern.scss`，将 `opacity 550ms ease, transform 750ms ease` 放到 `.post-card__visual` 的基础规则，移入和移出均使用平滑过渡；删除悬停与聚焦规则中重复的 transition 设置。图片与固定遮罩一起淡入的结构保持不变，移入后持续显示，移出时平滑淡出回到纯色。本节取代上一节“退出后直接恢复纯色”的设置。

Jekyll 构建与 diff 检查通过；深浅色模式分别逐帧检查移入和移出：移入透明度持续增加并保持为 1，移出透明度持续降低至 0，包含中间过渡帧。键盘聚焦和手机检查通过，无 JavaScript 错误或横向溢出。验证记录更新至上一节所列本地路径，未提交或推送 GitHub。

## 2026-11-15：替换图片浏览弹窗

完整移除旧的 Magnific Popup 集成，新增符合当前网站风格的图片浏览器。正文、照片、图片网格和原有图片链接保留；本次未运行 Git 命令，也未暂存、提交或推送任何文件。

| 文件 | 改动 |
| --- | --- |
| `assets/js/plugins/jquery.magnific-popup.js` | 删除旧插件源码。 |
| `_sass/minimal-mistakes/vendor/magnific-popup/_settings.scss`、`_magnific-popup.scss` | 删除旧插件的设置和全部样式。 |
| `_sass/minimal-mistakes.scss` | 移除旧插件 Sass 导入。 |
| `assets/js/_main.js` | 删除旧图片链接扫描和 `.magnificPopup()` 初始化。保留导航、搜索、目录、标题锚点、代码复制等功能。 |
| `assets/js/main.min.js` | 按 Rakefile 已有的源码顺序重新压缩，实际加载的包不再包含旧插件或初始化；清理过期的 `main.min.js.map`。 |
| `_includes/figure` | 将旧 `image-popup` 标记改为 `data-image-viewer`，继续兼容原来的 `popup=true` 参数。 |
| `_includes/image-viewer.html`（新增） | 原生 `<dialog>`、SVG 工具栏、图片区域、说明和序号；含关闭、上一张、下一张、放大和原图链接。 |
| `assets/js/image-viewer.js`（新增） | 独立的原生 JavaScript 图片浏览逻辑，无新增运行时图库依赖。 |
| `_sass/minimal-mistakes/_image-viewer.scss`（新增） | 灰白/深灰绿色面板、柔和模糊遮罩、圆角、阴影、进入/退出过渡、手机和横屏布局。 |
| `assets/css/main.scss` | 在现代样式层之后导入新的图片浏览器样式。 |
| `_layouts/default.html`、`_includes/scripts.html` | 加入弹窗结构，并加载新脚本。 |
| `DESIGN_REVIEW.md` | 记录全部替换点、使用方法和验证结果。 |

### 新的交互

- 图片按原比例适应浏览区域，不裁剪。支持两倍放大和滚动查看，再次点击放大按钮恢复适应窗口。
- 支持左右按钮、键盘左右键和手机横向滑动切换；单张图片时隐藏切换按钮。图片本身不会因普通点击而意外关闭。
- 关闭按钮、Esc 和点击面板外的遮罩均可关闭；保持平滑的进入和退出。打开时阻止背景滚动；关闭后恢复滚动和原链接焦点。Tab/Shift+Tab 在弹窗按钮间循环。
- 自动继承浅色、深色和跟随系统主题的有效配色，支持减少动画偏好和移动端实际可视区域。
- 图片说明优先使用链接 `title`，然后取所属 figure 的说明、图片 `alt`，最后使用文章标题；说明按纯文本显示。提供序号、加载提示、错误提示和打开原图的入口，并预加载下一张。
- 只收录当前可交互的图片链接，避免研究文章的深浅色两套配图重复出现。快速切换时忽略过时的加载结果。

### 兼容原有文章与后续配置

`#main` 下链接包裹图片、且链接指向常见图片扩展名时，会自动启用；支持大小写后缀以及带查询参数或锚点的 URL。原链接及 Ctrl/Cmd 点击行为保留。原图链接不依赖 JavaScript；新弹窗面向支持原生 dialog 的现代浏览器。

默认在同一篇正文或文章列表范围内浏览。可给局部图片容器添加 `data-image-gallery` 限定一组图片；给链接或容器添加 `data-no-image-viewer` 可退出弹窗；添加 `data-image-viewer` 可显式启用无图片后缀的图片链接。原有 `#lightgallery`/`.gallery-item` 名称只是文章图片网格的 HTML/CSS，继续保留其排版，并不加载旧弹窗插件。

### 验证

Jekyll 构建与两个 JavaScript 文件的语法检查通过。源码及重新生成的 JS/CSS 中已无旧插件、`mfp-*` 或 `image-popup` 标记。确认 `localhost:4000` 正在提供新结构、脚本和样式；没有停止或重启用户的 4000 服务。

独立本地 Edge 的 **29 项交互检查**通过：旅行文章与研究配图、深浅色、键盘进入/切换/焦点循环/返回、放大与恢复、按钮切换、图片点击保持打开、遮罩关闭、手机滑动、390px/320px/横屏、单图分组、带查询参数的地址、说明纯文本、加载失败、减少动画及搜索和标题锚点回归。没有 JavaScript 异常或新增横向溢出。测试使用临时静态端口并自动关闭，只读取本地图片，未测试外部图片服务器或实体 iOS 设备。

本地验证记录：`.jekyll-cache/visual-review/image-viewer-behavior-report.json`、`image-viewer-report.json`。截图：[旅行浅色](.jekyll-cache/visual-review/viewer-travel-light.png)、[旅行深色](.jekyll-cache/visual-review/viewer-travel-dark.png)、[手机](.jekyll-cache/visual-review/viewer-mobile-390-844.png)、[研究浅色](.jekyll-cache/visual-review/viewer-research-light.png)、[研究深色](.jekyll-cache/visual-review/viewer-research-dark.png)。

## 2026-11-15：压缩危地马拉文章新增照片

使用用户指定目录中的 `F:\ImageMagick\ImageMagick-7.1.1-Q16-HDRI\magick.exe`，将 4 张非封面 JPG 转为 WebP，参数为 `-auto-orient -quality 80`，没有缩放或裁剪。原图均为 4032×3024，EXIF 方向为 3（旋转 180°）；转换时将显示方向校正到像素中，输出仍为 4032×3024，纵横比例不变。

| 原图 → 新图 | 原大小（字节） | WebP 大小（字节） |
| --- | ---: | ---: |
| `IMG_5776.JPG` → `IMG_5776.webp` | 2,312,149 | 661,594 |
| `IMG_5779.JPG` → `IMG_5779.webp` | 2,416,937 | 759,164 |
| `IMG_5781.JPG` → `IMG_5781.webp` | 3,086,763 | 1,046,774 |
| `IMG_5788.JPG` → `IMG_5788.webp` | 2,524,078 | 740,740 |

- 合计从 **10.34 MB 降为 3.21 MB，减少 68.97%**，节省约 7.13 MB（十进制单位）。转换并核验成功后，删除这 4 张源 JPG。
- `_posts/2026-05-26-Guatemala-Tour.md`：更新对应的 8 处 `href`/`src`；同时将 `IMG_5779` 的 2 处重复斜杠 `/Travel//Guatemala Tour/` 规范为 `/Travel/Guatemala Tour/`。逐字核验其余内容和 front matter 均保持不变。
- 浅色封面 `IMG_6177.JPG`、深色封面 `IMG_0835.jpeg` 及其文章配置完全保留，文件 SHA-256 未变化；既有的 `IMG_5857.webp` 和 SVG 艺术素材也保持不变。
- `DESIGN_REVIEW.md`：补充压缩参数、尺寸、文件对应表、体积变化和验证结果。

验证：所有输出均可解码为 WebP，保持原始像素尺寸；对照原图的正确显示方向检查缩略画面和像素差异，确认没有倒转。Jekyll 构建通过，生成目录中的旧 JPG 已清理；实际请求 `localhost:4000`，4 张新图均返回 WebP 且尺寸、文件哈希正确，文章中的新路径正常，两张封面仍在使用。未进行任何 Git 操作。

本地记录：`.jekyll-cache/visual-review/guatemala-compression-report.json`；[压缩前后对照（每行左侧原图、右侧 WebP）](.jekyll-cache/visual-review/guatemala-compression-before-after.jpg)。

## 2026-11-27：为 robust-minimax-testing-i 添加代码包章节

- `_posts/2026-01-28-robust-minimax-testing-i.md`：在 Availability 后新增 **Code and Software**，沿用页面的英文文案、标题颜色和 `custom-link-3` 链接样式。分别介绍 Python 包及 R 包/复现实验脚本，并链接至 [Mean_ConTest](https://github.com/TomLee0122/Mean_ConTest) 和 [Mean_ConTest_R](https://github.com/TomLee0122/Mean_ConTest_R)。
- 根据网站首页已有的 Python 包链接、Python 仓库 README，以及作者 GitHub 主页列出的 R 仓库核实链接和简要说明；没有加入尚未核实的 PyPI/CRAN 发布状态或 R 安装命令。
- 将该文章 `last_modified_at` 更新为 2026-11-27；保留原有 Authors、Abstract、Availability、插图和正文。
- `DESIGN_REVIEW.md`：记录本次新增章节及核实依据。验证结果见下方；本次不进行任何 Git 操作。

验证：Jekyll 构建通过；实际请求 `localhost:4000/research-tags/robust-minimax-testing-i` 返回 200，新章节位于 Availability 后，两个仓库链接均按原有样式渲染，修改日期已更新，原有章节仍保留。未进行任何 Git 操作。

## 2026-11-27：第二批危地马拉照片压缩

将新加入的 5 张 JPG 和 3 张 HEIC 转为 WebP，均使用 `F:\ImageMagick\ImageMagick-7.1.1-Q16-HDRI\magick.exe` 编码，参数仍为 `-auto-orient -quality 80`。未缩放或裁剪，按正确显示方向保存原始分辨率和横竖比例：EXIF 为 6 的竖拍 JPG 校正后为 3024×4032，横图为 4032×3024，高分辨率 HEIC 竖图为 4284×5712。

| 原图 → WebP | 输出尺寸 | 原大小（字节） | WebP 大小（字节） |
| --- | --- | ---: | ---: |
| `IMG_0294.HEIC` → `IMG_0294.webp` | 4032×3024 | 2,158,083 | 1,156,994 |
| `IMG_0318.HEIC` → `IMG_0318.webp` | 4284×5712 | 4,375,733 | 2,811,988 |
| `IMG_0327.HEIC` → `IMG_0327.webp` | 4032×3024 | 2,445,339 | 1,564,552 |
| `IMG_5814.JPG` → `IMG_5814.webp` | 3024×4032 | 3,483,868 | 1,443,726 |
| `IMG_5833.JPG` → `IMG_5833.webp` | 3024×4032 | 4,166,401 | 1,701,040 |
| `IMG_5836.JPG` → `IMG_5836.webp` | 4032×3024 | 3,545,871 | 1,175,912 |
| `IMG_5848.JPG` → `IMG_5848.webp` | 3024×4032 | 5,334,092 | 2,371,418 |
| `IMG_5852.JPG` → `IMG_5852.webp` | 4032×3024 | 2,357,137 | 586,462 |

- 合计从 **27.87 MB 降为 12.81 MB，减少 54.02%**，节省约 15.05 MB（十进制单位）。核验完成后删除这 8 张对应原文件。
- 当前 F 盘 ImageMagick 的 HEIC 解码器报 `Too many auxiliary image references`，属于 [libheif 已知兼容问题](https://github.com/strukturag/libheif/issues/1190)。在网站忽略的 `.jekyll-cache/image-codecs` 中临时安装 pillow-heif 1.8.1（libheif 1.23.6）和隔离的 Pillow 12.3.0，将 HEIC 解码为无损 PNG 中间文件，再交给指定的 F 盘 ImageMagick 编码 WebP。保留 ICC 色彩配置；未更改原工具安装或全局 Python 包，完成后删除 PNG 中间文件。
- `_posts/2026-05-26-Guatemala-Tour.md`：仅替换 16 处对应的 `href`/`src` 文件名；按字节核验其余内容和 front matter 不变。英文文章未修改。
- 两张封面 `IMG_6177.JPG`、`IMG_0835.jpeg`、上一批 WebP 和 SVG 素材的 SHA-256 均保持不变。
- `DESIGN_REVIEW.md`：记录本批压缩参数、兼容处理、尺寸和验证结果。

验证：8 张 WebP 均完整解码，尺寸与原图正确显示尺寸一致，ICC 配置一致；查看原图与压缩图的逐张对照，核对了横竖方向。Jekyll 构建通过，生成目录内旧原图已清理；本地 HTTP 检查确认 8 张新图均返回 WebP，尺寸和文件哈希正确，文章引用已生效。未进行任何 Git 操作。

发现文章在压缩前已经引用 `IMG_0291.webp` 和 `IMG_0293.webp`，但图片目录中缺少这两个文件；保留原有引用，没有擅自用其他照片替代。

本地记录：`.jekyll-cache/visual-review/guatemala-2026-11-27/compression-report.json`；[第二批压缩前后对照（左原图、右 WebP）](.jekyll-cache/visual-review/guatemala-2026-11-27/before-after.jpg)。

## 2026-11-27：补齐此前缺少源文件的两张危地马拉照片

用户补入 `IMG_0291.HEIC` 和 `IMG_0293.HEIC` 后，沿用上一批兼容流程：使用缓存中的 pillow-heif 解码为无损 PNG，再由指定的 `F:\ImageMagick\ImageMagick-7.1.1-Q16-HDRI\magick.exe` 以 `-auto-orient -quality 80` 输出 WebP。没有缩放或裁剪，保留原始显示尺寸、横竖方向与 ICC 配置。

| 原图 → WebP | 输出尺寸 | 原大小（字节） | WebP 大小（字节） |
| --- | --- | ---: | ---: |
| `IMG_0291.HEIC` → `IMG_0291.webp` | 5712×4284 | 2,707,816 | 1,358,716 |
| `IMG_0293.HEIC` → `IMG_0293.webp` | 4284×5712 | 2,620,879 | 1,059,224 |

- 合计从 **5.33 MB 降为 2.42 MB，减少 54.62%**（十进制单位）。核验并查看对照图后，删除这两张 HEIC 原文件和临时 PNG。
- 中文文章已有对应的 4 处 WebP `href`/`src`，本次补齐图片文件即可，无需改动 Markdown；中英文文章、两张封面及其他图片均通过哈希核验保持不变。
- `DESIGN_REVIEW.md`：记录补图与压缩结果；上一节提到的两处缺图现已解决。

验证：Jekyll 构建通过，生成目录中的旧 HEIC 已清理；`localhost:4000` 上两张 WebP 均返回 200，格式、尺寸、文件哈希正确，文章引用已生效。未进行任何 Git 操作。

本地记录：`.jekyll-cache/visual-review/guatemala-2026-11-27-supplement/compression-report.json`；[补充照片压缩前后对照](.jekyll-cache/visual-review/guatemala-2026-11-27-supplement/before-after.jpg)。

## 2026-11-28：研究与学术卡片复用摘要配图

Research 与 Academic 文章的卡片悬停背景现在直接使用各自摘要里的图片，按网站当前生效的浅色/深色主题切换。摘要中的原有配图继续显示，悬停和键盘聚焦沿用原来的整体淡入、缩放、渐变遮罩与移出淡出效果。

| 文件 | 改动 |
| --- | --- |
| `_includes/archive-single.html` | 在构建时从摘要 HTML 的图片标签中读取 `img-light`、`img-dark` 对应的 `src`；支持现有的单/双引号及多个 CSS 类。为两种主题输出装饰图片层，避免单独维护每篇文章的背景图路径；每次渲染卡片时清空图片变量，防止不同文章之间串图。摘要的 Markdown 转换结果同时用于选图和原有摘要显示。 |
| `_sass/minimal-mistakes/_modern.scss` | 增加卡片背景浅/深色图片层的透明度切换，沿用 `body.dark-mode`，因此也支持 Follow system；主题切换过渡为 300ms，并继承原有减少动画与打印规则。 |
| `DESIGN_REVIEW.md` | 记录本次选图规则、改动与验证范围。 |

研究和学术卡片的选图优先级更新为：显式 `card_image` → `header.teaser` → 摘要浅色图（`img-light`）/普通图片 → 原有文章大图、数据映射与默认图。深色模式使用摘要的 `img-dark`；只有一张图片时两种主题共用该图，摘要没有图片时继续使用原有回退规则。显式指定封面时仍尊重该设置，不再自动叠加摘要的深色背景。本节取代前文研究/学术卡片固定使用数学几何图的说明。

本次没有修改文章、摘要或图片文件，没有添加 JavaScript、插件或新的图片素材；个人博客沿用原有封面选择方式。未运行任何 Git 命令，也没有停止或重启用户的 4000 端口服务。

验证：本地 Jekyll 服务已自动重新生成页面和样式。实际请求 `localhost:4000`，确认 4 张 Research 卡片与 2 张 Academic 卡片的背景均与各自摘要的浅/深色图片一致，12 个图片地址全部返回 200。个人博客的 7 张卡片经对照保持原有图片、摘要图片及链接，全部 20 篇文章源文件的 SHA-256 保持不变。

完整样式入口通过 Dart Sass 编译；实际提供的 CSS 包含正确的深浅色图片显示规则及原有悬停、键盘聚焦和减少动画规则。使用 Liquid 4.0.4 检查了成对图片、单张图片、仅深色图、无图回退、显式封面/teaser 优先级、其他分类不受影响、多类名/属性换序和连续渲染不串图，均通过。

首次验证时，浏览器工具未能取得 Edge 窗口控制（等待超时），当时的验证范围为本地生成页面、图片请求、样式编译和模板行为。后续桌面浏览器验证见下方；本次未检查手机布局。

### 同日补充：Edge 桌面浏览器验证

用户恢复浏览器访问后，通过 computer-use 技能恢复原有 Edge 网站窗口，在 1920×1080 桌面窗口中检查 `localhost:4000/research-tags/` 与 `/academic-tags/`。

- Research：检查 nonparametric-regression 的浅/深色悬停背景和静止状态，背景与摘要的星形集合/回归示意图一致；另查看 robust-minimax-testing-i 的深色背景。移出卡片后恢复纯色表面，标题与作者文字清楚可读。
- Academic：检查 Minimax Framework 卡片的浅/深色悬停和静止状态，背景正确使用摘要的集合交叠图；检查 Martingale 卡片的深色悬停，背景为对应的两条随机游走曲线。
- 键盘：使用 Tab 聚焦 exponential-regression 卡片标题，确认可见焦点框和背景图片同时显示；将指针移出卡片后，键盘聚焦仍能保持背景显示。
- 页面主题菜单的 Light、Dark 均可正常切换，原摘要配图和悬停背景一起更新；检查后恢复进入验证时的 Follow system 偏好。

上述桌面抽查未发现错图或文字可读性问题，无需进一步修改模板或样式。本次只补充验证记录，未运行 Git 命令，未停止或重启本地服务。未进行逐帧动画采样、系统主题自动变更模拟或手机布局测试。

## 后续改动：Research 卡片资源快捷栏

在研究卡片的摘要下方增加资源按钮，使用细分隔线、小型圆角按钮和内联 SVG 图标，沿用现有深浅色变量。`Paper` 使用稍有区分的柔和背景；鼠标悬停与键盘聚焦具有对应状态。按钮在窄屏自动换行，手机点击区域最小高度为 44px。现有卡片的摘要配图、背景淡入、缩放和主题切换继续保留。

当前 4 篇研究各显示 `Paper`、`arXiv`、`BibTeX`；robust-minimax-testing-i 另外显示 `Code (Python)` 和 `Code (R)`，共 14 个入口。`Paper` 指向文章中已有的本地最新版 PDF，论文和代码链接在新标签页打开；`BibTeX` 下载对应的本地 `.bib` 文件，无需依赖外部引用导出接口。目前没有明确归属于单篇研究的幻灯片，因此没有添加 `Slides` 入口。

| 文件 | 改动 |
| --- | --- |
| `_data/research-resources.yml`（新增） | 按文章 slug 集中管理资源列表，每项包含 `label`、`url`、`icon`、`description`，下载项另有 `download: true`。PDF、arXiv 和代码地址沿用原研究文章已有链接。 |
| `_includes/research-resources.html`（新增） | 独立资源栏组件，只对 Research 分类且有配置的文章输出；支持文章 front matter 中的 `research_resources` 覆盖集中配置。链接带有包含论文标题的读屏名称和资源说明，普通链接设置 `noopener noreferrer`。 |
| `_includes/archive-single.html` | 在原有摘要后调用资源栏组件。 |
| `_sass/minimal-mistakes/_modern.scss` | 增加资源按钮、深浅色、悬停、键盘焦点和窄屏换行样式；资源栏的层级高于标题原有的整卡链接，保证按钮可独立点击。 |
| `assets/bibtex/`（新增） | 4 份对应 arXiv 编号的 BibTeX 文件，整理当前题名、作者、2026 年版本、arXiv 编号及链接。robust-minimax-testing-i 的引用键和年份沿用作者 Python 仓库已有引用示例。 |
| `DESIGN_REVIEW.md` | 记录资源选择、配置方式和验证结果。 |

后续维护只需修改对应 slug 的资源列表。有确切幻灯片时可添加 `label: Slides`、`icon: slides` 和实际 URL；没有资源配置的卡片不显示资源栏。Academic、Personal 卡片和所有研究正文保持原样，无新增 JavaScript、插件或第三方图标依赖。

引用信息与项目归属核对依据：[robust-minimax-testing-i](https://arxiv.org/abs/2308.13036)、[robust-minimax-testing-ii](https://arxiv.org/abs/2605.11238)、[exponential-regression](https://arxiv.org/abs/2503.10794)、[nonparametric-regression](https://arxiv.org/abs/2611.17744)、[Python 仓库](https://github.com/TomLee0122/Mean_ConTest)、[R 仓库](https://github.com/TomLee0122/Mean_ConTest_R)。

验证：

- 4000 端口服务已自动构建并提供新组件。实际核对 4 张研究卡片的 14 个入口，8 个本地 PDF/BibTeX 地址均返回 200，PDF 文件头与 BibTeX 编号、括号配对正确，下载链接带有 `download` 属性。Academic 的 2 张卡片、Personal 的 7 张卡片按图片与链接逐项对照未变化，全部 20 篇文章源文件的 SHA-256 保持不变。完整样式通过 Dart Sass 编译。
- 使用 computer-use 技能在 Edge 1920×1080 桌面窗口查看深浅色静止/悬停效果与完整五按钮行，Tab 可聚焦资源按钮且焦点框清楚可见。实际点击 `Paper` 打开对应的 50 页 PDF，点击 `Code (R)` 打开正确的公开仓库，均没有误触文章详情页；随后关闭这两个测试标签页。
- 使用 Edge Responsive 模式检查 390×844 与 320×844 视口，五按钮行分别自动换成两行、三行，文字和点击区域完整，没有观察到新增横向溢出。这是浏览器模拟检查，未测试实体手机；BibTeX 的实际保存操作未触发，以下载属性和 HTTP 内容核对。
- 检查后恢复原先的 Follow system 主题、模拟器原尺寸及桌面窗口，关闭临时开发者工具，保留 Research 预览页面。

所有改动留在本地，未运行任何 Git 命令，未停止或重启用户的本地服务。


## 2026-11-29：迁移搜索至 Pagefind

将原有 Lunr 搜索迁移至固定版本 **Pagefind 1.6.0**，保留本地 Jekyll / Minimal Mistakes 架构。搜索在浏览器中运行，静态索引随网站发布；本次未暂存、提交、推送或部署网站。

### 当前行为

- 放大镜与 Ctrl / Command + K 打开原生 dialog 搜索弹窗，支持键盘导航、关闭后恢复焦点、输入法组合态和异步查询竞态处理。
- 展示命中高亮片段、最多三个章节链接，初始八个结果并可继续加载；Research / Academic / Personal 分类筛选，All 也包含普通单篇页面。
- 索引完整的单篇正文，排除列表聚合页、目录、作者侧栏、页脚与前后篇导航。当前共有 **21 条记录：Research 4、Academic 3、Personal 13、Pages 1（Short Bio）**。
- 使用统一的 `forceLanguage: zh` 索引，让同一输入框检索中文词语与英文关键词。保留 Pagefind 的默认前缀匹配；完全无命中时，原生引擎可能回退到较短前缀。双引号可做精确词语 / 短语查询，界面已添加提示。
- 默认检索网页正文；不自动提取论文 PDF 内容，也不提供跨语言翻译或数学公式语义匹配。

### 文件与构建

| 文件 | 用途 |
| --- | --- |
| `_includes/site-search.html`、`assets/js/site-search.js` | 弹窗、分类筛选、按需加载 Pagefind、查询与章节结果 |
| `_sass/minimal-mistakes/_site-search.scss` | 深浅色、键盘焦点和手机布局 |
| `_includes/search-metadata.html`、`_layouts/single.html` | 索引正文范围、标题与分类元数据 |
| `_plugins/pagefind_search.rb`、`scripts/build-search.mjs` | 在 Jekyll `post_write` 后生成搜索索引，失败会让构建明确失败 |
| `package.json`、`package-lock.json` | 锁定 Pagefind 与平台二进制版本；Node.js 18+；锁文件保留在源码仓库 |
| `SEARCH.md` | 本地运行、发布步骤、语言与索引范围的维护说明 |

首次运行先 `npm ci`，以后仍可使用 `bundle exec jekyll serve --port 4000`。每次普通构建和监听重建后会自动更新 `_site/pagefind/`。GitHub Pages 的默认安全构建不会运行自定义 Ruby 插件，相关构建后索引步骤已写入 SEARCH.md；本次没有配置或触发线上发布。

清理了整个 `assets/js/lunr/`、原 `_includes/search/`、闲置 search 布局、旧搜索 SCSS 和切换逻辑，以及旧 provider 配置、无用翻译键、vendored 标记和过时 Algolia Travis 文件，共删除12个旧文件。共用 JavaScript 已重新压缩，压缩包不再含旧搜索逻辑；导航宽度计算继续保留共用搜索按钮。

### 本轮验证

- 暂存版本及个人网站实际源目录均成功执行 Jekyll 构建；Pagefind 产出21条记录。构建仅有主题已有的 Sass 弃用警告。
- 实际运行 Pagefind 生成的 JavaScript 与 WebAssembly：`power`、`ROC`、`likelihood` 均能检索到 Minimax 长文中原先未索引的内容；`期望`、`条件期望`、`初级`、`京都` 查询通过。标题、分类、高亮片段和章节 hash 均核验。
- 独立小型 HTML fixture 验证 `/journal/` 子路径无双前缀、未标记页面不入索引，以及删除文章后重建不再返回已删除记录。测试未向正式 `_posts` 写入样例。
- Edge 实际检查浅色 / 深色弹窗、分类筛选、中英文查询、Ctrl+K、非空输入 Escape 关闭；点击 ROC Curve 搜索结果，实际进入 `/academic-tags/minimax-framework.html#roc-curve` 并定位到对应章节。
- 在首页用 Edge Responsive 模式抽查320px与390px宽度的深色弹窗及中文结果，按钮、输入框和片段均在视口内。此为浏览器模拟，未测试实体手机。
- 实际4000端口确认新脚本和搜索包返回200，旧 Lunr 脚本返回404；服务日志确认源文件修改后自动重建 Pagefind 索引。
- 401个原有文章、首页、图片与PDF文件的 SHA-256 与迁移前一致；`git diff --check` 通过。

浏览器工具在恢复设备模拟设置时因无法充分确认当前 URL 而安全停止，随后没有继续浏览器操作。测试窗口可能仍保留开发者工具 / 设备模拟，主题暂留 Dark；可在浏览器中关闭开发者工具，并把主题改回进入测试时的 Follow system。

实际索引查询报告保存在 `.jekyll-cache/visual-review/pagefind/report.json`，另有针对原生前缀回退行为的日志，仅保留在本地缓存，不作为网页发布。


## 2026-11-29：补齐 GitHub Pages 的 Pagefind 发布流程

用户将搜索迁移上传至 GitHub Pages 后，本地可用而线上显示通用的搜索不可用提示。本轮实际请求公开站点：首页与 `/assets/js/site-search.js` 返回200，`/pagefind/pagefind.js`、`/pagefind/pagefind-entry.json` 均返回404。公开 Actions 记录显示最新发布仍使用 `dynamic/pages/pages-build-deployment` 默认流程（run 46306251363）。

原因是默认 Pages Jekyll 安全构建不运行 `_plugins/pagefind_search.rb`，不会生成本地 `post_write` 钩子负责的索引；本地 `_site/` 又未提交。上一轮迁移只在说明中记录了部署条件，没有补齐自动发布流程，本轮完成这一遗漏。

- 新增 `.github/workflows/pages.yml`：推送到 `main` 或手动触发时，在 Ubuntu 24.04 上安装 Node24 / Ruby3.3 和开发依赖，执行普通生产模式 Jekyll 构建（自动生成 Pagefind），检查索引，再上传完整 `_site/` 并使用官方 Pages action 发布。
- 新增 `scripts/verify-search.mjs`、`npm run search:verify`：发布前检查 JS入口、worker、manifest、WebAssembly、元信息、索引 / 片段 / 分类数据非空及主页搜索地址；拒绝零文档或缺少搜索包的产物，避免页面构建成功但搜索资源缺失时继续发布。
- `Gemfile.lock` 增加 `x86_64-linux` 与现有 ffi、google-protobuf、sass-embedded 版本对应的 Linux 变体，其他依赖版本不变，支持 Ubuntu 的冻结安装。
- `SEARCH.md` 补充仓库 Settings → Pages → Source 选择 GitHub Actions、推送工作流及线上资源检查步骤。

验证：工作流 YAML 和 build/deploy 依赖解析通过；所有官方 Actions 精确版本及其输入输出经官方仓库核对。现有完整21文档索引通过新检查，缺少搜索包、零文档、缺少分类分片的测试产物分别被正确拒绝。使用实际个人站源代码在干净临时输出目录执行 `JEKYLL_ENV=production` 的 Jekyll / Pagefind 构建，成功生成21文档，并通过发布前检查；仅有已有的 Sass 弃用警告。没有在 GitHub runner 上运行工作流，也没有更改远程 Pages Source。

本轮只修改本地构建配置与文档，未提交、推送、触发线上发布或修改网站内容。用户仍需提交并推送这些改动，并将远程 Pages Source 改为 GitHub Actions，之后新工作流才会在 GitHub 生效。

## 2026-11-29：替换全站文本拖选配色

旧黑底来自 `_sass/minimal-mistakes/_reset.scss` 原第 35、40 行：`::-moz-selection` 和 `::selection` 两段全局规则，均指定 `color: #fff`、`background: #000`。

| 文件 | 改动 |
| --- | --- |
| `_sass/minimal-mistakes/_reset.scss` | 删除旧的两段白字黑底规则及对应注释，不以覆盖规则保留旧设置。 |
| `_sass/minimal-mistakes/_modern.scss` | 添加 `--site-selection-bg`、`--site-selection-ink` 两个主题变量，并在 `body.dark-mode` 中设置深色值；用新的全局 `::selection` 和独立的 Firefox `::-moz-selection` 规则应用配色，选中时清除文字阴影。 |
| `DESIGN_REVIEW.md` | 记录原设置位置、配色、清理方式和验证范围。 |

配色沿用网站低饱和的青绿与灰色体系，使用不透明背景以避免受卡片照片或其他表面颜色影响：

| 当前主题 | 选区背景 | 选中文字 | 计算文字对比度 |
| --- | --- | --- | --- |
| 浅色 | 雾青 `#d2e3de` | 深墨绿 `#183b33` | 9.22:1 |
| 深色 | 灰青 `#3b6259` | 浅灰白 `#edf6f1` | 6.19:1 |

Follow system 继续使用当前生效主题的选区颜色；没有新增 JavaScript、动画或依赖，也没有修改 Pagefind 的命中词 `mark` 样式。后续修改拖选颜色只需编辑这两个变量。

验证：

- Jekyll 构建通过，Pagefind 仍生成 21 条记录，`npm run search:verify` 通过。实际请求 4000 端口的 CSS，只包含新的两段选区规则，旧的黑底设置已从源码及生成样式中移除。
- 使用 computer-use 技能检查现有 Edge 本地首页窗口：鼠标实际拖选包含普通正文与链接的多行文本，深色显示灰青底浅字；切换到 Light 后，同一段选区正确更新为雾青底深字。
- 打开现有 Pagefind 搜索弹窗，输入并拖选中文“期望”，确认搜索框选区可读，搜索返回 2 个结果，命中词高亮仍保持原来的样式；随后清空测试词并关闭弹窗。
- 检查后恢复进入时的 Follow system 偏好，保留原首页和窗口，不更改浏览器设置、不打开开发者工具、不停止或重启 4000 服务。
- 全部 27 个文章、页面及首页内容文件的 SHA-256 与改动前一致。本次未运行任何 Git 命令。

本轮实际视觉检查为 Windows Edge 桌面窗口；Firefox 兼容规则已编译但未在 Firefox 中运行检查，未测试实体手机。浏览器连接宿主不可用时，改用 computer-use 读取并操作已有 Edge 窗口，未另开个人资料或使用旧的浏览器状态。

本地构建与样式检查记录：`.jekyll-cache/visual-review/text-selection/build.log`、`report.json`。

## 2026-12-03：Personal / Travel 旅行地图

在 `/personal-tags/#travel` 的 Travel 标题下、游记卡片列表之前，加入现代简约的本地旅行地图。沿用网站的青绿、灰白、深灰绿色变量，包含圆角面板、国家/城市统计、国家筛选、聚合标记、城市列表和中英文游记入口；跟随 Light、Dark、Follow system 的当前有效配色。仅在 Personal 的 Travel 标签中显示，Research、Academic 和其他标签不加载地图脚本。

### 初始地点与游记

根据已有文章初始化 **4 个国家、17 座城市／小镇、6 篇旅行记录**；按用户补充要求，也纳入未完成的游记。

| 国家 | 城市／小镇 |
| --- | --- |
| United States | Chicago、Anchorage、Fairbanks、Seattle |
| Japan | Tokyo、Kyoto、Nara、Osaka |
| Guatemala | Guatemala City、San Pedro La Laguna、San Juan La Laguna、San Marcos La Laguna、Panajachel、Santiago Atitlán、Antigua |
| Thailand | Bangkok、Ayutthaya |

旅行记录为 Chicago River Tour、Alaska、Seattle、Japan、Guatemala、Thailand，提供各自的中文和英文文章链接。Seattle、Thailand 的入口标记为 **In progress**。地点基于目前游记内容，不暗示已覆盖完整旅行史；坐标是用于概览的近似城市中心，不是个人轨迹或道路导航数据。

### 交互与无脚本内容

- 世界视图填色标记这些国家；相邻城市聚合为数字圆点。点击国家筛选或已访问国家的轮廓，可以聚焦相关地点；点击聚合点继续展开，点击城市或城市按钮查看对应游记。
- 提供放大、缩小和世界视图重置。放大后显示城市名称，进行近似的标签避让和边缘检查；阿蒂特兰湖周边等密集地点也可通过完整城市列表独立选择。
- 国家和城市按钮使用原生按钮，带有选中状态和可见键盘焦点；中英文链接与城市列表提供等价入口。SVG 图形本身对读屏隐藏，避免图形的互动节点与完整原生控件重复朗读。
- 不截获滚轮，不接管手机页面纵向滚动，不请求定位权限。未添加拖拽平移或道路底图；通过国家、城市选择及重置进行视图导航。
- 无 JavaScript 时，仍显示国家填色、统计、可展开的地点清单和 12 个中英文游记链接。地图交互按钮等待脚本初始化后启用。

### 文件改动

| 文件 | 改动 |
| --- | --- |
| `_data/travel-map.json`（新增） | 集中维护国家代码、城市 ID、名称、经纬度、对应旅行记录和两种语言的链接。统计由数据生成，不按中英文文章重复计数。 |
| `_includes/travel-map.html`（新增） | 地图面板、筛选、SVG 容器、统计、城市清单、游记链接、来源说明与无脚本内容。 |
| `_includes/travel-world.svg`（新增） | 约 122 KB 的内联世界轮廓，176 个国家／地区路径；不包含南极洲。无需运行时下载地图瓦片。 |
| `assets/js/travel-map.js`（新增） | 独立原生 JS，实现投影、国家/城市选择、聚合、缩放边界、重置、城市名称与尺寸变化后的标记重算；支持重复载入保护。仅本页加载，无新增运行时框架。 |
| `_sass/minimal-mistakes/_travel-map.scss`（新增） | 深浅色地图表面、标记、选中状态、标签、面板和控件；窄屏换行、44px 原生按钮区域、减少动画与打印设置。 |
| `assets/css/main.scss` | 导入独立地图样式。 |
| `_pages/personal-tags.html` | 用 `travel_map: true` 显式启用本页地图，并传给 taxonomy 组件。 |
| `_includes/posts-taxonomy.html` | 仅在收到启用参数且当前 taxonomy 为 Travel 时插入地图。 |
| `_includes/scripts.html` | 根据页面启用参数加载新地图脚本。 |
| `scripts/build-travel-geography.py`（新增） | 使用 Python 标准库，从固定版本数据生成 SVG。它不参与普通 Jekyll 构建，已在现有 `scripts` 排除范围内。 |
| `assets/maps/NOTICE.txt`（新增） | Natural Earth 数据来源、公共领域说明、固定版本与哈希、Natural Earth I 投影及 d3 ISC 许可、底图更新方法。 |
| `DESIGN_REVIEW.md` | 记录全部集成点、初始地点、维护方法和验证限制。 |

### 后续维护

修改 `_data/travel-map.json` 即可添加城市：在对应国家的 `cities` 中增加唯一 `id`、显示名 `name`、十进制度数 `lat`/`lon` 和所属 `trip`；在该国 `trips` 中维护对应的唯一 `id`、标题 `label`、中文 `url`、英文 `url_en`。未完成的游记设置 `status: "in-progress"`。已有国家内增加城市不需要修改 JS 或重新生成世界底图。

增加国家时使用与底图匹配的三字国家代码。所有文章路径由 `relative_url` 处理以兼容子目录部署。普通构建只需现有的 Jekyll / Pagefind 流程，不需要 API Key、Python、地图服务器或新增 npm 运行依赖。

底图采用固定版本 [Natural Earth 1:110m v5.1.2](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson)，使用 [Natural Earth I 投影](https://github.com/d3/d3-geo/blob/v3.1.1/src/projection/naturalEarth1.js)，许可与完整维护步骤见 `assets/maps/NOTICE.txt`。这是一张轻量世界概览地图，放大后的海岸线仍为低分辨率地理轮廓。

### 验证范围

- Jekyll 构建与新 JS 语法检查通过，Pagefind 仍生成 21 条记录，搜索发布前检查通过。
- 本地 HTTP 确认地图位于 Personal 的 Travel 标题后、原卡片列表前；统计为 4 / 17，6 篇旅行记录的 **12 个中文/英文链接均返回 200**。首页、Research、Academic 不显示地图，也不加载其脚本；本地 JS、样式及来源说明均可访问。
- 使用隔离在 `.jekyll-cache/travel-map-qa` 的 jsdom 24.1.3 运行 **42 项 DOM 交互检查，全部通过**：17 座城市链接对应、4 个国家筛选、密集点聚合/展开、缩放边界、重置、重复初始化、尺寸变化、无脚本内容、额外城市数据适配、城市名称及 320/390 宽度下的近似标签边界、子路径链接 fixture，无 JS 异常。
- 用 CLI 将世界浅/深色、日本及危地马拉局部 SVG 静态导出并查看，检查轮廓、配色、标记和标签。这是独立静态 SVG 预览，不是浏览器截图；没有把原始 GeoJSON 或临时 QA 依赖放进发布资源。
- 遵照本次用户要求，没有启动、连接或控制浏览器/桌面应用。未进行浏览器真实 CSS 布局、原生键盘/触控或实体手机测试；DOM 宽度和子路径检查使用模拟尺寸及 HTML fixture，不冒充浏览器实测。

原有游记正文、图片、文章卡片和搜索代码未修改。未操作 Git，未停止或重启用户的 4000 服务，未上传或发布网站。

本地记录：`.jekyll-cache/travel-map-qa/report.json`、`http-report.json`，构建日志 `.jekyll-cache/visual-review/travel-map-build.log`；静态地图预览位于 `.jekyll-cache/travel-map-qa/`。


## 2026-12-03：升级旅行地图的底图、拖动与缩放体验

针对上一版世界轮廓偏粗、缺少拖动、缩放切换生硬和地名不足的问题，将主地图升级为 **MapLibre GL JS 6.20.0 + OpenFreeMap**。这条记录补充并取代上文中“仅本地 SVG、不能拖动、没有详细底图”的当前行为描述；旧记录保留作为开发历史。

### 方案与资源来源

上一版使用本地 Natural Earth SVG。新版本的引擎、地点数据、游记链接、国家叠加层仍保存在网站内；浏览详细地图时，底图样式、矢量瓦片、字体和 sprite 来自 OpenFreeMap。该公开服务无需账号或 API key，提供适合本网站的 Positron / Dark 配套样式；其无 SLA，因此保留本地 SVG 和原生地点/游记列表作为降级。

选型时对照了 [MapLibre 官方文档](https://maplibre.org/maplibre-gl-js/docs/)、[OpenFreeMap 集成指南](https://openfreemap.org/quick_start/)与[服务说明](https://openfreemap.org/)。Leaflet 也能实现拖动缩放，但 CARTO 目前的官方底图条款已要求使用自己的 key；继续维护纯 SVG 则需要自行实现多级标签和避让。综合地名、缩放质量、主题适配与静态站点集成，采用 MapLibre。

### 行为改动

- 鼠标拖动与惯性平移；支持双击缩放、键盘方向键/加减号和触屏双指手势。关闭旋转和倾斜，保持简约二维地图。
- 右上角加减号使用约 400 ms 的平滑缩放；国家筛选、世界视图和城市定位使用平滑相机移动。点击聚合点后平滑展开；点击城市关联原有中英文游记。减少动态效果偏好下，自定义相机动画时长为 0，原生引擎也遵循设备的惯性偏好。
- 显示随级别变化的国家、首都、主要城市、城镇和道路等底图标注。保留 Positron 自带首都层，并为 Dark 补充明确的国家首都标签层；地点标注由引擎处理碰撞避让。
- 浅色/深色底图跟随网站当前有效主题，包括 Follow system。定制水域、陆地和地名配色，保留镜头、当前国家和城市选择。
- 去过的国家以低饱和绿色叠加在底图标签下。粗分辨率的本地国家叠加层在 zoom 4–6 渐隐，避免影响详细海岸线和街道；城市标记可继续放大查看。
- 普通滚轮继续滚动网页；使用 Ctrl / ⌘ + 滚轮缩放地图，触屏使用双指。地图旁提供简短提示。
- 引擎/CSS/底图仅在地图接近视口时加载；固定画布高度，避免加载造成布局跳动。网页其他页面不加载地图引擎。
- 无网络、WebGL2 不可用、加载超时或图形上下文丢失时，显示本地世界概览和重试入口。地点选择与游记链接保持可用；无 JavaScript 时仍能展开原生列表访问游记。完整拖动、详细地名与缩放依赖在线底图和 WebGL2。
- 保留 **4 个国家、17 座城市/小镇、6 篇旅行记录**，包括 Seattle 与 Thailand 的 In progress 状态。没有改动游记正文或图片。

### 文件改动

| 文件 | 改动 |
| --- | --- |
| `assets/js/travel-map.js` | 将主交互从手动修改 SVG viewBox 更换为 MapLibre；加入延迟加载、动画、筛选/聚合、地名与首都层、主题监听、重试、异步竞态保护和本地降级；保留本地概览的投影与标记。 |
| `_includes/travel-map.html` | 增加使用 `relative_url` 的引擎/worker/CSS/GeoJSON 地址、独立交互容器、状态提示和重试按钮，更新来源说明；保留原生地点与游记列表。 |
| `_sass/minimal-mistakes/_travel-map.scss` | 调整地图画布高度、底图配色、交互容器淡入、控件层级、图例、归属与提示区；清除旧 SVG 交互专用样式；补充移动端、打印与减少动画适配。 |
| `assets/maps/travel-countries.geojson`（新增） | 从相同 Natural Earth 源数据生成的四国叠加层，11,901 字节，仅保留 code/name 与经纬度。 |
| `scripts/build-travel-geography.py` | 同时生成世界 SVG 和上述国家 GeoJSON；国家列表读取 `_data/travel-map.json`。原世界 SVG 字节保持不变。 |
| `assets/vendor/maplibre-gl/6.20.0/`（新增） | 本地保存固定版本的官方 ESM 主库、ESM worker、CSS 和完整 LICENSE，原始文件不修改；README 记录来源、SHA-256 与更新步骤。 |
| `assets/maps/NOTICE.txt` | 明确区分在线矢量底图与本地 SVG 降级，记录引擎许可证、OpenFreeMap / OpenMapTiles / OpenStreetMap 归属、国家叠加层与维护方法。 |
| `DESIGN_REVIEW.md` | 记录此次选型、每个改动点与验证范围。 |

新增引擎、worker 与 CSS 共约 1.75 MB 原始文件（gzip 测量合计约 471 KB；实际传输是否压缩取决于服务器）。仅按需加载；没有将世界瓦片、字体或临时测试依赖放入网站仓库。现有 Jekyll / Pagefind 构建流程、Gemfile、package.json 均不需要新增运行依赖。

### 后续维护

继续在 `_data/travel-map.json` 中添加城市、游记与 In progress 状态。同一国家增加城市不需要生成底图。添加国家后运行 `python scripts/build-travel-geography.py` 更新国家叠加层；首次缺少缓存时使用 `--fetch`。固定版本库与完整归属说明见 `assets/vendor/maplibre-gl/6.20.0/README.txt` 和 `assets/maps/NOTICE.txt`。

### 验证与边界

- Jekyll 构建成功；Pagefind 仍生成 21 条记录，搜索发布前验证通过。只有既有 Sass 弃用警告。
- 54 项 DOM/API 模拟检查全部通过，无未处理异常：覆盖全部 17 城市的游记对应与定位、国家筛选、聚合点与过期响应、主题重建/缓存/竞态、减少动画、懒加载、重复初始化、模块/CSS/样式/国家数据/WebGL 构造失败与重试、12 秒 CSS 超时、22 秒启动超时、TileJSON 元数据失败、可恢复的单瓦片错误、图形上下文丢失、子路径与 320/390 宽度模拟。
- 使用与 MapLibre 6.20.0 依赖范围匹配的官方 `@maplibre/maplibre-gl-style-spec 26.11.0` 校验 6 个完整浅/深色样式状态（含新增图层及主题往返、重试），均为 0 错误。测试依赖只安装在忽略的缓存内。
- HTTP 确认地图仅出现于 Personal / Travel；主页、Research、Academic 不加载地图脚本。12 个中英文游记链接全部返回 200；本地引擎/worker/CSS/GeoJSON 均为 200，ESM 主库与 worker 的 MIME 为 application/javascript。
- 对官方服务做有界实网请求：两种样式、TileJSON、两张代表性矢量瓦片、Regular/Bold/Italic 字体、普通与 Retina sprite、低缩放栅格均返回 200，CORS 为 `*`。TileJSON 的 place 层包含国家/城市名称、capital 与 rank 等字段。没有批量下载地图。
- 本轮遵照用户要求，没有启动、连接或控制浏览器/桌面应用。DOM 检查使用 MapLibre API stub，真实引擎的 GPU 绘制、浏览器排版、原生拖动/触屏手感尚未验收，不能用模拟检查替代这些视觉验证。

没有操作 Git，没有停止或重启用户的 4000 服务，没有上传或发布网站。

本地记录：`.jekyll-cache/travel-map-qa/maplibre-report.json`、`.jekyll-cache/travel-map-v2/http-report.json`、`asset-verification-report.json`；构建日志 `.jekyll-cache/visual-review/travel-map-v2-build.log`。

## 2026-12-04：修复旅行地图被旧 SVG 遮挡、无法拖动与点击的问题

用户反馈新版地图没有生效，地图不能拖动、地点点击无响应。本次在用户允许后，使用 computer-use 查看并操作已有的本地 Edge 网站窗口，复现并修复了问题。

### 原因与修改

1. MapLibre 的 CSS 延迟加载，里面的 `.maplibregl-map { position: relative }` 与网站原来的 `.travel-map__interactive { position: absolute }` 具有相同优先级，后加载的插件规则覆盖了绝对定位。真实交互画布因此被排在旧 SVG 后面，又被外层 `overflow: hidden` 裁掉。
   - `_sass/minimal-mistakes/_travel-map.scss`：将定位选择器改为 `.travel-map .travel-map__interactive`，提高优先级，确保后加载的插件 CSS 无法把交互画布挤出视口；添加注释解释原因。
2. SVGElement 没有 HTMLElement 的 `hidden` 反射属性。`overview.hidden = true` 只添加 JavaScript 普通属性，没有设置实际 HTML 特性，旧 SVG 始终没有隐藏。
   - `assets/js/travel-map.js`：地图就绪时改为 `overview.setAttribute("hidden", "")`，降级时改为 `overview.removeAttribute("hidden")`，与现有 `[hidden] { display: none !important }` 配合。

上一轮模拟测试没有载入插件 CSS，也没有添加真实引擎会设置的 `maplibregl-map` 类；对 SVG 隐藏状态仅检查 `.hidden` 普通属性，因此漏掉了这两个真实浏览器问题。此次改为检查真实特性，并加入编译后的站点 CSS 与后加载插件 CSS 的优先级契约检查。

### 验证

- 真实 Edge 中，修复前地点点击没有改变选择；修复后已看到带国家、城市、街道标注的底图。
- 实际点击 Japan 筛选，地图平滑定位日本；实际点击地图上的 Tokyo 标记，选择标题更新为 Tokyo，并显示正确的中英文 Japan 游记链接。
- 在 Tokyo 放大视图中实际横向拖动，地图与标记位置随之移动；加号与减号都能改变地图比例，并观察到过渡画面。
- 实际切换 Dark 后地图可见、Tokyo 选择保留；点击世界视图按钮，筛选恢复 All places，重新显示完整世界地图与全部旅行标记。检查后恢复进入时的 Light 偏好。
- Jekyll 构建和 JS 语法检查通过；Pagefind 仍为 21 条记录，搜索验证通过。55 项更新后的 DOM/API 与 CSS 契约检查通过。
- 模拟测试仍不代表真实触屏验收；本轮实际交互验证为现有 Windows Edge 桌面窗口。

本轮正式源码只修改上述 JS、SCSS 与本记录。没有改动游记、数据、插件版本、Git 或线上网站，没有停止或重启 4000 服务。

本地检查记录：`.jekyll-cache/travel-map-qa/maplibre-report.json`、`bootstrap-contract.cjs`；构建日志 `.jekyll-cache/visual-review/travel-map-fix-build.log`。

## 2026-12-06：清除最初版本的 SVG 旅行地图

根据要求，移除最初设计的静态 SVG 世界地图及其残留逻辑。当前 Travel 面板只使用已有的 MapLibre 交互地图；原有国家/城市数据、地点清单、中英文游记入口、拖动缩放和主题功能继续使用。此节取代前文有关“保留旧 SVG 作为降级地图”的当前行为描述，历史记录保留供审阅。

| 文件 | 本次改动 |
| --- | --- |
| `_includes/travel-world.svg` | 删除约 122 KB 的旧版世界轮廓源文件，不再内联到 Personal 页面。 |
| `_includes/travel-map.html` | 删除旧世界地图、国家填色和标记 SVG 容器；加入简单的加载/失败文字占位，更新帮助与来源说明。 |
| `assets/js/travel-map.js` | 删除 Natural Earth I 投影、SVG 标记聚合与绘制、旧地图选中高亮、尺寸变化重绘和切回旧图的全部代码。MapLibre 就绪时隐藏文字占位；失败时显示提示与重试，地点/游记列表仍可用。 |
| `_sass/minimal-mistakes/_travel-map.scss` | 删除旧地图、国家轮廓、标记和专用颜色变量及打印回显规则；加入简洁文字占位样式，打印时隐藏交互画布。保留新版画布的定位优先级修复。 |
| `scripts/build-travel-geography.py` | 只生成新版使用的国家 GeoJSON；删除世界 SVG 生成、投影公式、路径处理和仅供旧投影使用的 d3 许可下载。今后运行脚本也不会重新生成旧地图。 |
| `assets/maps/NOTICE.txt` | 更新为单一 MapLibre 渲染方案；保留引擎、在线底图及国家边界的来源与许可，移除已删除投影和 SVG 的维护说明。 |
| `DESIGN_REVIEW.md` | 记录清除范围、当前失败状态与验证结果。 |

验证：

- 新 JS 语法检查、Jekyll 构建、Pagefind 搜索验证通过，仍为 21 条索引记录。
- 离线重新运行地理数据脚本，国家 GeoJSON 与修改前的 SHA-256 完全一致，旧 SVG 文件没有重新出现。
- 在既有 MapLibre API stub/DOM 检查上更新占位节点契约并增加旧版残留检查，共 **56 项通过、0 项失败**；覆盖国家/城市选择、游记链接、聚合、缩放/重置、主题往返、延迟加载、失败/超时/重试、WebGL context loss、重复初始化和 CSS 定位优先级。此检查没有重新执行真实 GPU 绘制或实体触屏交互。
- 实际请求 `localhost:4000`：Personal 页已无旧世界轮廓、国家路径和 SVG 标记层，新 JS 与源码字节一致；17 个地点、12 个中英文游记链接和 4 项新版地图资产正常。首页、Research、Academic 不额外加载地图。没有停止或重启用户的 4000 服务。

游记正文、文章内的 Google 地图、新版 MapLibre 发行文件及 Git 均未改动。本地记录：`.jekyll-cache/travel-map-qa/maplibre-cleanup-report.json`、`cleanup-http-report.json`；构建日志 `.jekyll-cache/visual-review/travel-map-cleanup-build.log`。

## 2026-12-13 · 主页访客计数器

英文与中文主页的 News 下方新增访客卡片。两个主页共用按浏览器去重的统计，其他页面不加载计数器。原有 News、文章、图片、导航和发布工作流保持不变。

| 文件 | 改动 |
| --- | --- |
| `_layouts/home.html` | 在原有内容之后仅为 `/` 和 `/home_CN/` 引入组件。 |
| `_includes/home-visitors.html` | 提供中英文标题、三档时段选择、访客数与图表区域。排除搜索索引，生产环境关闭示例入口。 |
| `assets/css/main.scss`、`_sass/minimal-mistakes/_home-visitors.scss` | 引入独立样式，沿用主题颜色、圆角与阴影。适配深浅色、手机、小屏和减少动态效果偏好。数据不足两个点时采用紧凑布局。 |
| `assets/js/home-visitors.js` | 默认显示全部时段。7 天和 30 天显示每日访客及可用时的环比，全部时段按月累计。数字和曲线在进入视口时呈现，支持指针、触摸及键盘。时段切换复用一次请求的结果。 |
| `_config.yml` | 添加 `home_visitors.endpoint`。留空时正式构建隐藏组件。开发版不使用该地址。 |
| `scripts/home-visitors/worker.mjs` | 校验来源及主页路径，常见爬虫和禁用存储的浏览器仅读取数据。用随机浏览器标识的哈希去重，按芝加哥日历日统计。 |
| `scripts/home-visitors/schema.sql` | D1 保存访客哈希及首访日期，通过触发器累计每月新访客。有效写入时保留最近 60 天日明细，用于本期与上期分别去重。 |
| `scripts/home-visitors/wrangler.jsonc`、`scripts/home-visitors/.gitignore` | 定义 Worker、D1 绑定名及正式站点来源，排除 Wrangler 本地状态和环境文件。 |
| [部署说明](scripts/home-visitors/README.md) | 记录普通预览、本地 D1 联调、线上启用与关闭步骤，以及统计范围和局限。 |

**本地验收**

- 通过现有 4000 端口检查两个主页及 Academic、Personal、Research 页面，只有两个主页在 News 后各加载一次脚本。普通预览只统计当前浏览器，可切换到明确标注的示例数据。
- 使用临时 Edge 配置验证 1440、360、320 像素宽度、深浅色、中英文、时段切换、键盘提示、示例切换及本地 D1。无脚本异常或横向溢出。截图保存在 `.jekyll-cache/visual-review/visitors-*.png`。
- 本地 Wrangler 与 D1 验证重复访问、跨语言、跨日、并发、7 天与 30 天边界、历史累计、60 天清理、只读及错误来源和路径拒绝。临时 8787 服务已关闭，4000 服务未重启。
- Jekyll 分别检查空地址和临时测试地址的生产构建。通过模拟请求验证域名隔离、存储禁用和服务错误。Worker 打包预检、JS 语法与 Pagefind 验证通过，搜索索引仍为 21 条。

**上线状态**　当前未登录 Cloudflare，未创建远端 D1 或部署 Worker，公开地址留空。未操作 Git 或发布网站。首次启用后开始累计，无法还原之前的历史访客。清空浏览器存储或换设备后，访客可能再次计入。

## 2026-12-13 · Guatemala Tour 新增照片

- `assets/images/Travel/Guatemala Tour/` 中新增的 6 张正文照片使用 F 盘 ImageMagick 以 `-auto-orient -quality 80` 编码为 WebP，未缩放或裁剪。两张 HEIC 沿用上次的 pillow-heif 无损解码流程。合计从 20,511,607 字节降至 8,890,192 字节，减少 56.66%。
- `IMG_0375.HEIC`、`IMG_0393.HEIC` 输出为 5712×4284，`IMG_5861.JPG`、`IMG_6098.JPG` 为 4032×3024，`IMG_5865.JPG`、`IMG_6119.JPG` 为 3024×4032。核对方向、尺寸、ICC 配置和 [压缩前后对照图](.jekyll-cache/visual-review/guatemala-2026-12-13/before-after.jpg) 后删除 6 张原图。
- `_posts/2026-05-26-Guatemala-Tour.md` 仅更新 6 个图片地址与 6 个放大链接。英文版、两张封面、其余图片及 SVG 的哈希均未变化。
- 删除原图后，4000 端口的 6 张 WebP 均返回 200，文件哈希及 12 处引用正确，生成目录已无旧图，Pagefind 验证通过。未修改网站样式或操作 Git。

## 2026-12-13 · Blog 标题与封面配色

### 如何调整单篇文章

在文章开头两条 `---` 之间编辑 `heading_colors`。以下内容来自 [Guatemala 中文版](_posts/2026-05-26-Guatemala-Tour.md)。标题继续使用普通 Markdown 语法，无需添加颜色标签。

```yaml
heading_colors:
  h1: { light: "#215E57", dark: "#83D7C6" }
  h2: { light: "#415A71", dark: "#AFC9E3" }
  h3: { light: "#89603B", dark: "#E3BC90" }
```

- `title` 控制文章页的大标题，`h1` 到 `h6` 对应正文里的 `#` 到 `######`。十六进制色值要加引号，避免 YAML 把它当成注释。
- 只填希望自定义的层级或模式。未填写时，文章大标题和三级到六级标题沿用主题文字色，一级标题使用浅色棕红与深色淡珊瑚红，二级标题使用主题绿色。大标题悬停或键盘聚焦时使用本篇一级标题强调色，未设置时使用主题绿色。
- 同一目的地的中英文版目前配色相同，分别保存在各自的 Markdown 文件中。修改一篇不会自动更新另一篇。
- 日麻教程保留牌型和番数的语义色。自定义名称使用小写字母、数字和连字符，例如 `han-2` 对应标题里的 `<span class="han-2">`。只对标题中的对应文字生效。

### 文件与范围

| 文件 | 改动 |
| --- | --- |
| `_layouts/single.html` | 给 posts 集合的文章添加 `page--post`，隔离 Short Bio 等使用同一布局的页面。 |
| `_includes/head/custom.html` | 根据单篇文章的配色输出局部 CSS 变量及命名颜色，复用现有浅色、深色和跟随系统的切换逻辑。 |
| `_sass/minimal-mistakes/_modern.scss` | 统一文章标题、悬停与键盘聚焦、正文各级标题及二级标题分隔线，保留目录及嵌套组件自己的配色。 |
| `_sass/minimal-mistakes/_my-style.scss`、`_variables.scss` | 移除旧二级标题颜色、芝加哥专用颜色类及未使用的棕红色变量。自定义摄影封面主副标题统一白色，文字加轻阴影，照片中部增加渐变遮罩。 |
| `_posts/` 内 20 篇文章 | 迁移 342 处标题颜色标记。学术及研究文章使用默认值。芝加哥和日本游记中会因移除标签而改变的旧锚点已显式保留。 |

### 游记与实际预览

| 目的地 | 主题色 | 手机预览 |
| --- | --- | --- |
| Chicago | 淡紫、蓝灰 | [深色](.jekyll-cache/visual-review/post-colors/chicago.png) |
| Alaska | 冰川蓝、松绿 | [浅色](.jekyll-cache/visual-review/post-colors/alaska.png) |
| Japan | 枫红、淡紫、暖橙 | [深色](.jekyll-cache/visual-review/post-colors/japan.png) |
| Guatemala | 湖水绿、火山蓝、陶土色 | [深色](.jekyll-cache/visual-review/post-colors/guatemala.png) |
| Thailand | 金棕、暖褐 | [浅色](.jekyll-cache/visual-review/post-colors/thailand.png) |
| Seattle | 湖蓝、林绿 | [浅色](.jekyll-cache/visual-review/post-colors/seattle.png) |

### 验证

- 对照修改前的本地页面，20 篇文章的 535 个正文标题、原有锚点、522 个目录项、正文、链接和图片一致。除标题、配色与锚点外，Markdown 源文件其他行逐字节一致。
- 在本地 Edge 中逐篇复核两种模式的实际文字颜色。正文标题及其中的语义色相对页面纯色背景最低对比度为浅色 5.18:1、深色 7.80:1。该数字不包括摄影背景。[对比度记录](.jekyll-cache/visual-review/post-colors/contrast.json) · [摄影封面](.jekyll-cache/visual-review/post-colors/guatemala-hero.png) · [学术文章](.jekyll-cache/visual-review/post-colors/academic.png)
- 手动切换与系统主题跟随测试通过。首页、Short Bio 和列表页没有加载文章专属配色。完整浏览器复测未出现脚本错误。生产构建和 Pagefind 验证通过，仍为 21 个索引页面。
- 保留正文内的独立强调色、图注、折叠按钮、提示框、字体和卡片设计，未操作 Git 或发布网站。

## 2026-12-13 · 提示框与正文链接

### 样式与交互

- 在 `_sass/minimal-mistakes/_modern.scss` 集中定义链接和提示框的深浅色配色。跟随系统时复用同一套主题变量。
- 首页提示、城市简介和独立信息框使用柔和的绿色背景，警告使用暖棕色强调。统一左边线、圆角、间距和字体。行内提示跟随所在段落换行，每行保留背景与圆角。共覆盖 39 处。
- 首页和文章文字链接继承所在段落、表格或提示框的字体和字号，保留下划线。访问前后颜色一致，悬停、按下和键盘聚焦时加强下划线。行程表中有彩色底纹的链接沿用主题正文色，保证辨识度。
- 窄屏下宽表格在自身容器内横向滚动，避免英文版日本游记的表格把整个页面撑宽。
- 从 `_my-style.scss` 和 `_variables.scss` 清理正文旧链接样式、重复提示框规则及相应的闲置色值。图注中的旧链接和警告样式单独保留。

### 文章与跳转

- 整理中英文阿拉斯加和日本游记的提示框结构，去除警告标题的硬编码颜色。保留原有文字与警告符号。
- 在阿拉斯加、日本、芝加哥河中英文游记及日麻教程共 7 个 Markdown 文件中，修复 242 个正文链接。旧路径、本机地址和空链接改为同页锚点，英文文章优先定位对应英文段落。为天龙寺、渡月桥的中英文折叠按钮补充目标 ID，保留原有展开行为。
- 英文日本游记中的 Dotonbori 仅有占位地址 `TTTTBBBBDDDD`，且没有对应章节。保留文字，移除无效链接。
- 未改动图片、图库、图注和弹窗。日麻教程图注内的 3 个 localhost 链接留待图片板块调整时处理。

### 验证

- 对比改动前后 27 个本地页面。忽略排版空白后正文文字一致，786 个图片元素、423 个图注、540 个含图片的链接及目录、正文标题一致。核对正文站内链接和锚点，外部站点的可用性未逐一测试。
- 本机 Edge 抽查 9 个页面的浅色和深色模式，检查桌面和手机宽度、字体、字号、下划线、换行及主题配色。另行检查鼠标悬停与键盘焦点。Pagefind 验证通过，索引包含 21 页。
- 本地预览可查看[中文警告](.jekyll-cache/visual-review/links-2026-12/note.png)、[英文行内提示](.jekyll-cache/visual-review/links-2026-12/japan.png)、[英文警告与链接](.jekyll-cache/visual-review/links-2026-12/alaska-dark.png)和[首页](.jekyll-cache/visual-review/links-2026-12/home.png)。

## 2026-12-14 · 正文图片预览，第一阶段

[本地 Guatemala Tour](http://localhost:4000/personal-tags/guatemala-tour) · [横竖四图](.jekyll-cache/visual-review/photo-gallery/desktop.png) · [手机排版](.jekyll-cache/visual-review/photo-gallery/mobile.png) · [深色双图](.jekyll-cache/visual-review/photo-gallery/dark-pair.png) · [悬停](.jekyll-cache/visual-review/photo-gallery/hover.png) · [弹窗](.jekyll-cache/visual-review/photo-gallery/viewer.png)

### 写作示例

在文章开头的 YAML 中写一次图片目录。下面的文件名均取自这篇游记。

```yaml
photo_dir: "/assets/images/Travel/Guatemala Tour/"
```

在正文中把图片组独立成段，前后各留一个空行。每张图片写一行，文件名后可用竖线加独立图注。单图和多图使用同一种写法，`caption:` 是整组的可选图注。

```liquid
{% photos %}
- IMG_5776.webp
caption: 危地马拉城一景。
{% endphotos %}

{% photos %}
- IMG_0293.webp | 圣佩德罗小镇街上头顶洗衣盆的妇女们。
- IMG_0291.webp | 从我们的住处望去。
{% endphotos %}
```

- 文件名可包含空格。以 `/` 开头的站内路径会忽略 `photo_dir`。组件只读取站内原图，不下载外部资源。
- 图注可用行内 Markdown 或 HTML。独立图注优先用于弹窗和替代文字，缺省时用组图注。两者都未提供时使用文件名。
- 默认按原顺序自动分行。可将起始标签写为 `{% photos layout="1+2" width="75%" %}`，第一行一张、第二行两张。分行数之和须等于图片数。另支持 `layout="stack"` 逐张排列和 `type="diagram"` 去掉圆角与悬停放大。
- 默认宽度为正文的 96%，可填 1% 至 100%。图片组宽度不超过 540px 时改为单列，两张竖图可保持并排。窄屏下可读性优先于手动分行。

### 修改记录

- `Gemfile` 新增 FastImage，已在本机安装。其他环境首次使用运行 `bundle install`。沿用现有 GitHub Actions 的 Jekyll 构建流程，无须更改部署配置。
- 新增 `_plugins/photos.rb`。解析标签和目录，构建时读取尺寸，按原图宽高比分行。输入错误会报告文件名或选项。修改插件本身后需要重启 Jekyll，编辑文章可直接自动重建。
- 新增 `_includes/photo-gallery.html`。统一生成原图链接、语义化图注、宽高属性、懒加载与异步解码。复用现有弹窗，按全文切换，未改弹窗脚本。
- 新增 `_sass/minimal-mistakes/_photo-gallery.scss` 并在 `assets/css/main.scss` 引入。同排图片等高，单图最大高度约为视口的 78%。加入圆角、细边线、轻阴影、主题图注和放大提示。鼠标悬停仅在容器内放大 2.5%，系统要求减少动效时关闭放大。
- `_posts/2026-05-26-Guatemala-Tour.md` 新增 `photo_dir`，替换 4 组单图、4 组双图、2 组四图。将原来的方位说明分别放到对应照片下，保留公共图注和可悬停查看的文字，后者也可用键盘聚焦。原图、顺序、封面、地图、正文和其他文章未变。英文版还没有正文照片。

### 验证

- 核对 20 张照片的路径、原始尺寸、顺序和弹窗图注。正式构建、本地自动重建和 Pagefind 验证通过，索引含 21 页。
- 测试 WebP、JPG、JPEG、SVG、PNG，检查子路径部署、手动分行、Markdown 图注、缺图和错误参数。
- 本地 Edge 验证 320、390、768、1024、1280、1440 像素宽度以及深浅色、悬停、键盘、焦点恢复、触屏滑动、缩放。阻止站点脚本后，仍保留 20 个原图链接及等高布局。
- 1280 像素窗口下，原文宽 960px 的地图嵌入框会超出可用宽度。隐藏全部新图片组后溢出仍存在，本阶段保留地图原样。

## 2026-12-14 · 全站正文图片迁移

### 覆盖范围

核对 20 篇文章，本轮迁移 13 篇。连同已完成的 Guatemala Tour 中文版，14 篇有独立正文插图的文章共 300 组、422 张可预览图片。按中英文页面的实际出现次数统计，深色变体不重复计数。其余 6 篇没有独立正文插图。未改封面、列表摘要、作者头像、地图嵌入或图片文件。

| 用途 | 组数 | 显示规则 |
|---|---:|---|
| 旅行照片 | 174 | 保持原始顺序和比例，同排等高。分离与方位有关的图注，保留整组说明、来源网址、提示和隐藏文字 |
| 论文图表、地图和示意图 | 29 | 不裁边、不放大悬停、不加圆角和阴影。透明图保留白色底，手机充分利用正文宽度 |
| 日麻牌型 | 97 | 小组合不强制拉宽，成对示例牌在手机上仍左右并排。整手牌可点开缩放 |

- 阿拉斯加、芝加哥河、日本游记的中英文版，以及泰国游记中文版均已迁移。日本游记的折叠区保持可用，行程表中 8 个小图链接保留紧凑显示和原图弹窗。标题中的标志、地图卡片的缩略图仍按原用途显示。
- 5 篇学术与研究文章使用图表模式。含同尺寸深色原图的 5 张插图各自只占一个预览位置。系统或手动主题变更时，缩略图、弹窗与原图地址同步更新。无独立深色图的 ROC 曲线和覆盖、打包示意图保留原图色彩。
- 日麻教程中另有 57 张行内牌图，按字号缩放并保留在原句或图注中。点击大图时，弹窗用文字牌名补全含图图注。修复原来指向 localhost 的 3 个图注链接。

### 写作与实现

在 YAML 中添加 `photo_type: diagram` 或 `photo_type: tiles` 可修改整篇文章的默认模式，也可以在单个图片组中使用 `type="diagram"`、`type="tiles"` 或 `type="photo"` 覆盖。下面的单图示例取自 Minimax Framework。

```yaml
photo_dir: "/assets/images/Academic/minimax_framework/"
photo_type: diagram
```

```liquid
{% photos width="90%" dark="neyman_pearson_lemma_invert.png" alt="Rejection regions A and B in the Neyman–Pearson lemma" %}
- neyman_pearson_lemma.png
{% endphotos %}
```

- `_plugins/photos.rb` 和 `_includes/photo-gallery.html` 增加默认类型、单图替代文字 `alt` 和单图深色版本 `dark`。两项均可省略，深浅两张图要同尺寸。SVG 的百分比宽高不再限制预览为 100 像素。
- `assets/js/image-viewer.js` 同步主题与原图链接，保留已有按键、缩放和触摸操作。`_photo-gallery.scss` 与 `_image-viewer.scss` 分别控制预览、弹窗中的图表和牌型样式。
- 从 `_my-style.scss`、`_modern.scss` 和 `_variables.scss` 移除旧的 lightgallery 布局、正文双层图片、旧图注链接与警告配色及闲置变量。列表摘要的主题切换独立保留。

### 原有文件问题与验证

- 英文日本游记的富士山照片改为磁盘上实际存在的 `2025-06-22 110128.jpg`。芝加哥中英文游记中桥梁小屋地图现在打开预览所示的 `THP-map-01.webp`。
- [日麻教程](_posts/2024-09-13-日麻の初级教程.md#L360)中的 `wangpai_1.jpg`、`wangpai_2.jpg` 不在素材目录。[日本游记中文版](_posts/2025-04-17-Japan-Tour-Plan.md#L511)与[英文版](_posts/2025-12-27-Japan-Tour-Plan_EN.md#L514)各有 6 处涩谷对照图的原地址为空。保留原说明并标注待补，未生成空图片请求。
- 对照原页面核实正文、标题、目录、地图、插图顺序和图注来源链接。275 个不同的位图文件均可解码，SVG 已在浏览器内验证。阿拉斯加的 Denali_Map.webp 为 14244 × 8922，解码占用较大，本轮保留原始文件。
- 生产构建、本地自动重建和 Pagefind 校验通过，搜索索引仍为 21 页。Edge 复测了 14 篇文章在桌面浅色及手机深色下的预览，并检查折叠内容、切换主题、弹窗序号、缩放和原图地址。测试环境屏蔽外部脚本，部分截图会显示公式源码。
- 本地截图包括[日本游记九图](.jekyll-cache/visual-review/gallery-all/hangar-dark.png)、[手机端图注](.jekyll-cache/visual-review/gallery-all/japan-mobile.png)、[研究图表](.jekyll-cache/visual-review/gallery-all/research-mobile.png)、[ROC 弹窗](.jekyll-cache/visual-review/gallery-all/roc-viewer.png)和[手机端牌型](.jekyll-cache/visual-review/gallery-all/tiles-mobile-pair.png)。

## 2026-12-14 · 游记地图预览

### 阅读体验

- 芝加哥河、阿拉斯加、日本游记的中英文版，加上危地马拉与西雅图的中文版，共 8 篇文章的 168 处地图都已迁移。地点和路线分别使用图钉与路线图标，标题、地址、Google Maps 外链和开关放在同一张卡片内。
- 卡片沿用照片组的 96% 正文宽度、间距和阴影。地图高度随容器和窗口调整，移除了固定 960 像素的旧布局。窄卡片将操作放到第二行，长地址自动换行。卡片跟随全站主题，地图底图保留 Google 自身的配色。
- 窗口宽度大于 850 像素时默认展开，其余宽度默认收起，可直接在原文展开。西雅图保留各设备默认收起的设置与原有锚点。手动选择在当前页面调整窗口尺寸时仍生效。
- 只有预览展开且接近阅读位置时才自动加载地图。手动展开时立即插入地图，收起后保留已加载的实例及缩放位置。按钮可用键盘操作，支持减少动态效果。若组件脚本未加载，仍可通过卡片上的 Google Maps 链接打开地图。

### 写作方式

在文章开头的 YAML 中指定数据文件。以下示例对应 [西雅图游记](_posts/2026-08-29-Seattle-Tour.md) 和 [seattle.yml](_data/places/seattle.yml)。

```yaml
map_set: seattle
maps_collapsed: true
```

正文中单独写一行，前后留空行。

```liquid
{% include place-map.html id="smith-tower" %}
```

- `maps_collapsed` 可省略。英文版增加 `map_language: en`，共用同一份数据，按需提供 `name_en`、`address_en`、`title_en`、`note_en`、`embed_en`。
- 在 [地点数据目录](_data/places/) 的对应文件下增加一条记录。普通地点可只写 `name` 与 `address`，默认按名称及地址生成 Google Maps 查询。需要准确指定地图时用 `embed` 填写原嵌入代码的 src，用 `url` 填写分享链接。路线应同时提供这两个链接并设 `route: true`，以保留途经点和交通方式。
- `note` 是卡片底部可见的说明，`title` 是嵌入地图的辅助标题，默认取说明或地点名。`anchor` 可保留旧文章的定位链接。

### 实现与核对

- 新增 [组件模板](_includes/place-map.html)、[组件样式](_sass/minimal-mistakes/_place-map.scss) 和 [交互脚本](assets/js/place-map.js)。由 `assets/css/main.scss` 引入样式，`_includes/scripts.html` 只在指定了 `map_set` 的页面加载脚本。已在 `_my-style.scss`、`_modern.scss` 中清理旧地图卡片规则。照片预览、图片弹窗和旅行归档地图保持原样。
- 5 个 YAML 文件共 93 条记录。逐项比对 168 个嵌入地址、地名、原地址文字和 130 条图注。原有说明性图注继续显示，重复地名的图注移入嵌入地图的辅助标题。正文、目录、照片顺序及其他链接核对一致。原先在注释中停用的地图保持停用。
- 日本游记的国会议事堂与东京车站原本共用同一短链接。两个语言版本的 4 个外链改为按各自英文名及地址搜索，其余 164 个外链保持原值。
- 在 Edge 中检查 8 篇游记的桌面与手机布局，另测 320 像素宽的长路线、平板宽度、嵌套折叠区、键盘操作与禁用组件脚本的情况。实际加载了西雅图的地点和危地马拉的路线。地图内容由 Google 提供，未逐一联网核实全部地点。
- 通过 Jekyll 生产构建、本地自动重建、JavaScript 语法与 Pagefind 校验，索引仍为 21 页。手动开合过渡为 210 毫秒，开启减少动态效果后直接切换。构建日志仍有主题原有的 Sass 弃用警告。
- 本地截图包括[路线和说明](.jekyll-cache/visual-review/article-maps/guatemala-open.png)、[桌面地点](.jekyll-cache/visual-review/article-maps/seattle-open.png)、[手机深色模式](.jekyll-cache/visual-review/article-maps/seattle-mobile-open.png)和[英文长路线](.jekyll-cache/visual-review/article-maps/long-route.png)。

## 2026-12-14 · 清理旧图片与地图预览

### 移除的内容

- 从 `package.json`、`package-lock.json` 和本地依赖中移除未使用的 LightGallery 2.8.3。核对其余 npm 依赖及版本均未改变。清理旧 Magnific Popup 留下的空样式目录。
- 在阿拉斯加中英文游记中各移除 2 组被 HTML 注释包住的旧版地图。每组包括固定宽度的桌面 iframe 和手机地图卡片。两个版本中启用的 19 张地图各自保持原样。
- 日麻教程删除 10 条旧版图注占位注释。牌图、说明和缺图待补信息均保留。
- 从 `_reset.scss` 清理使用内嵌图片拼接地图时的宽度例外，从 `_modern.scss` 删除已无对应元素的图库链接例外。调整 `_page.scss`，使正文链接的通用图片悬停阴影跳过新组件，随之删除 `_photo-gallery.scss` 中的反向覆盖。
- 从阿拉斯加、芝加哥河、日本和西雅图的旅行图片目录移出 6 个旧 Google Maps 图标，合计 179,022 字节。逐个核实无引用并校验移动前后哈希。[本地备份](.jekyll-cache/visual-review/preview-cleanup/icons/)保存在 Jekyll 缓存中，不会发布，清空缓存会一并移除。

### 保留与注意事项

- 保留 Minimal Mistakes 原生 `figure` 和 `gallery` 模板接口、深浅色封面与列表摘要图、行内牌图、日本行程表缩略图、图片弹窗和 Travel 归档交互地图。这些功能与已移除的预览方式相互独立。
- 阿拉斯加两篇文章中，原先随 HTML 一起输出的 10 条住宿备注已改成 Liquid 注释。原文仍在 Markdown 中，构建后的 HTML 已不含这些注释。若源码仓库公开，源文件与 Git 历史仍可能包含私人备注。此次清理未修改 Git 或线上版本。

### 验证

- 清理前后比对 27 个生成页面。忽略注释和格式空白后，正文结构、文字、图片和链接保持一致。300 组图片、422 个预览项、8 个表格图片链接与 168 个地图预览均已核对。所有预览原图、缩略图和深色版本均有对应的本地文件。
- 使用隔离的 Edge 抽查照片、学术图表、日麻牌型的悬停和原图弹窗，测试中英文游记在桌面及手机宽度下的地图开合。测试时屏蔽外部请求，检查了嵌入框的按需创建和尺寸。
- Jekyll 生产构建、本地重建与 Pagefind 搜索索引校验通过，索引保持 21 页。

## 2026-12-14 · 修复主页访客数切换时闪过 0

- [home-visitors.js](assets/js/home-visitors.js#L230) 原先每次切换都从 0 开始计数。在本地三个时段均为 1 时，复现了点击后出现的 `1 → 0 → 1`。
- 首次加载直接显示统计结果。切换时保留原来的 420 毫秒缓动，从屏幕当前显示的数值过渡到新数值。快速切换会取消上一段动画。数值相同时不重写数字，重复点击已选时段不重绘图表。真实的零访客仍显示 0，开启减少动态效果时直接显示目标值。
- 中英文主页共用此次前端修复。统计口径、Cloudflare Worker、D1、请求次数及配置不变。使用本地预览、示例和模拟接口数据完成 96 次切换检查，覆盖两种语言、真实零值、千位分隔、连续点击及减少动态效果。隔离 Edge 实测两个主页的正数样例，逐帧与 DOM 写入记录均未出现 0。没有请求线上计数器。
- 本地和生产模式构建、JavaScript 语法检查及 Pagefind 校验通过。4000 端口保持关闭，未操作 Git 或部署线上版本。

## 2026-12-14 · Short Bio 教育时间线

### 内容与布局

- [Short Bio](_pages/short_bio.md) 使用一列按时间倒序堆叠的卡片，保留教育部分的 `#education-experience` 锚点，标题简化为 Education。Honors and Awards 的内容、顺序及锚点不变。
- [教育经历](_data/education.yml) 记录西北大学统计学博士、统计与数据科学硕士和北京大学统计学学士。博士卡显示 2023 – Present 及 Expected 2028，保留两个学位都始于 2023 年的事实。导师和博士研究兴趣取自[原英文主页](index.html)，学校及导师姓名可点击。
- 图标采用两所学校官网提供的原始 PNG，合计约 30 KB。[西北大学图标](https://common.northwestern.edu/v8/icons/favicon-180.png)和[北京大学校徽](https://www.pku.edu.cn/pku_logo_red.png)已保存在 `assets/images/Logos/`，读者无需连接外站加载图片。

### 复用与维护

在页面正文中单独写一行，前后各留一个空行。

```liquid
{% include timeline.html items=site.data.education %}
```

- 直接编辑 YAML 即可。组件按文件顺序显示各项。新建 `_data/experience.yml` 后，把引用中的 `site.data.education` 换成 `site.data.experience` 就能复用。
- 学校用 `institution`，其他机构可用 `organization`。学位用 `degree`，职位可用 `title`。可选 `location`、`department`、`description` 和 `url`。省略 `logo` 时使用 `initials` 或名称首字母，圆形校徽可以设置 `round_logo: true`。
- 年份用 `start` 和 `end`。进行中设 `current: true`，预计毕业年份用 `expected: true` 与 `end` 组合。毕业后去掉两个标记、核对实际年份即可。
- 导师用 `advisor.name` 和可选的 `advisor.url`。研究兴趣用列表 `interests`。其他类型可以用 `tags` 与 `tags_label`。未填写的栏目自动省略。
- [模板](_includes/timeline.html) 使用有序列表与语义化时间标记。[样式](_sass/minimal-mistakes/_timeline.scss) 从 `assets/css/main.scss` 引入，复用全站颜色、字体和阴影。组件宽度不超过 590px 时，日期移到学校信息下方。
- [入场动画](assets/js/timeline.js) 由 `_includes/scripts.html` 在含时间线的页面加载。卡片首次进入视口时淡入并向上移动 10px，同批依次延迟 80ms。未加载脚本或开启减少动态效果时，内容直接显示。

### 验证

- 隔离 Edge 检查 320、375、390、940、1024、1280 和 1440 像素宽度下的布局、校标、悬停和深浅色主题，未见横向溢出。检查了停用动画脚本、减少动态效果和缺省字段的表现。
- 原有奖项 HTML 与锚点逐项核对一致。生产构建、JavaScript 语法和 Pagefind 校验通过，仍有 21 页索引。构建日志包含 Sass 弃用提示。
- 本地截图包括[桌面浅色](.jekyll-cache/visual-review/education/timeline-desktop.png)、[桌面深色](.jekyll-cache/visual-review/education/desktop-dark.png)、[手机浅色](.jekyll-cache/visual-review/education/mobile-light.png)和[手机深色](.jekyll-cache/visual-review/education/mobile-dark.png)。

## 2026-12-14 · 教育卡片内的可折叠荣誉与奖项

- [Short Bio](_pages/short_bio.md) 原先的独立奖项列表已并入教育经历。[教育数据](_data/education.yml) 中，2026 年的 Bruce Spencer TA/GA Award 放在西北大学博士卡片，北京大学的 5 项奖项放在本科卡片。按时间与展示优先级调整了本科奖项顺序。保留所有名称和年份、导师、研究兴趣以及原有的页面锚点。没有奖项的硕士卡片无额外标题或分割线。
- [时间线模板](_includes/timeline.html) 调用[奖项模块](_includes/awards.html)和[列表模板](_includes/award-list.html)。[独立样式](_sass/minimal-mistakes/_awards.scss) 由 `assets/css/main.scss` 引入。使用线性奖杯图标和金色年份标签。奖项区域不超过 480px 宽时，年份移到奖项名称下方。
- 各卡片的开关互相独立。使用原生 `details` 和 `summary`，可用鼠标、触屏、回车或空格操作。支持相关 CSS 特性的浏览器使用 240 毫秒的高度过渡，开启减少动态效果时立即切换。无需 JavaScript，不引入新依赖。

### 维护方式

每段经历下的 `awards` 按 YAML 顺序列出。每项填 `name` 和 `years`，可选 `url` 和 `description`。同一奖项多次获奖可写成 `years: [2020, 2022]`。

- `awards_preview` 的默认值为 3。超过该数量时，先显示前几项，展开后显示全部，再次收起时仍保留前几项。
- 数量未超过展示上限时，默认全部显示，仍可整组隐藏。设为 0 时，默认整组收起。省略 `awards` 或留空则不显示模块。
- 独立使用时可引用 `{% include awards.html items=site.data.awards preview=3 %}`，对应的 `_data/awards.yml` 需为奖项列表。当前页面直接使用各段教育经历下的奖项数据。

### 验证

- 对照迁移前页面核实 6 项奖项与 10 个获奖年份、教育信息、研究兴趣和 4 个锚点。通过 7 种数据配置测试、正式构建与 Pagefind 校验，搜索仍收录 21 页。构建日志仍含 Sass 弃用提示。
- 在 Edge 中验证深浅色、320 至 1440 像素的多种宽度、回车和空格、快速反复开合、禁用时间线脚本与减少动态效果。打印预览下显示所有奖项。旧浏览器可能直接开合，没有过渡。
- 本地截图包括[默认状态](.jekyll-cache/visual-review/awards/stack.png)、[完整奖项](.jekyll-cache/visual-review/awards/expanded.png)和[手机深色模式](.jekyll-cache/visual-review/awards/phone-dark-open.png)。

## 2026-12-14 · 危地马拉游记火山段新增照片

- 使用 `F:\ImageMagick\ImageMagick-7.1.1-Q16-HDRI\magick.exe`，按 `-auto-orient -quality 80` 将 8 张 JPG 转成 WebP。共 20,989,041 字节降至 6,460,488 字节，节省 14,528,553 字节（69.22%）。未缩放、裁剪或改变比例，保留 ICC 色彩配置。
- `IMG_6142`、`IMG_6162`、`IMG_6165` 为竖片（3024 × 4032）。`IMG_6146`、`IMG_6167`、`IMG_6179`、`IMG_6192`、`IMG_6214` 为横片（4032 × 3024）。逐张解码并核对方向和尺寸。[本地压缩前后对照图](.jekyll-cache/visual-review/guatemala-acatenango-2026-12-14/before-after.jpg)每两张为一组，左侧为原图，右侧为 WebP。
- [中文游记](_posts/2026-05-26-Guatemala-Tour.md#L236) 只更新 8 处文件名。两张封面 `IMG_6177.JPG`、`IMG_0835.jpeg` 保持原样，正文再次引用的浅色封面也保留 JPG。列表封面、英文版、其余图片与 SVG 校验值不变。
- 通过本地 4000 端口核实 8 张 WebP 的响应、文件哈希、预览及弹窗链接后，删除 8 张原始 JPG。自动重建后再次验证，生成目录无对应旧图，Pagefind 校验通过。

## 2026-12-19 · 危地马拉游记火山登顶与下山照片

- 处理 12 月 18 日深夜至 19 日凌晨新增的 6 张 JPG、1 张 HEIC 和 1 张 PNG 截图。使用 `F:\ImageMagick\ImageMagick-7.1.1-Q16-HDRI\magick.exe` 按 `-auto-orient -quality 80` 转成 WebP，合计从 16,351,153 字节降至 5,950,888 字节，减少 10,400,265 字节（63.61%）。
- `IMG_6194`、`IMG_6203`、`IMG_6207`、`IMG_6215` 为 4032 × 3024，`IMG_6195`、`IMG_6201`、`IMG_0919` 为 3024 × 4032，`IMG_6205` 为 1170 × 2532。未缩放或裁剪，保留原有 ICC 色彩配置及 7 张照片的 GPS 元数据。[本地逐图对照](.jekyll-cache/visual-review/guatemala-acatenango-2026-12-19/before-after.jpg)每组左侧为原图，右侧为 WebP。
- [中文游记](_posts/2026-05-26-Guatemala-Tour.md#L273) 仅替换 8 处文件名。深浅色封面、正文中复用的封面、列表封面、英文版及其余图片均保持原样。
- 核对本地 4000 端口的图片响应、文件哈希、预览尺寸与弹窗链接后删除 8 份原图。自动重建后再次验证，源目录与生成目录均无这批旧图，Pagefind 校验通过。
