# 网站搜索

搜索使用固定版本的 Pagefind 1.6.0。搜索索引与网站一起以静态文件提供，查询在访问者的浏览器中完成。

## 本地运行

需要 Ruby / Bundler，以及 PATH 中可用的 Node.js 18 或更新版本。

```powershell
npm ci
bundle exec jekyll serve --port 4000
```

`npm ci` 只需在首次运行或依赖锁文件变化后执行。Jekyll 的 `post_write` 钩子会在首次构建及监听到源文件变化后，自动重新生成 `_site/pagefind/`。索引失败会使该次构建失败并显示原因。

安装迁移前已经启动的 Jekyll 进程需要重启一次，才能加载新插件。

## GitHub Pages 发布

仓库使用 `.github/workflows/pages.yml` 在每次推送到 `main` 后构建和发布完整网站：安装 Node / Ruby 依赖 → 普通 Jekyll 构建（插件自动生成 Pagefind）→ `npm run search:verify` → 上传完整 `_site/` → 部署 Pages。

首次启用时，在 GitHub 仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。将工作流和相关源文件一起提交并推送；之后查看 Actions 中名为 **Deploy website with Pagefind** 的任务，也可用 Run workflow 手动触发。

默认的 **Deploy from a branch** 方式使用安全模式，不运行 `_plugins/pagefind_search.rb`，也不会执行 `npm ci`。源码即使上传成功，线上仍可能缺少 `/pagefind/pagefind.js` 和索引文件，而搜索界面会显示通用的不可用提示。

检查线上部署时，以下两个地址应返回200：

- `https://tomlee0122.github.io/pagefind/pagefind.js`
- `https://tomlee0122.github.io/pagefind/pagefind-entry.json`

工作流在发布前验证搜索入口、worker、WebAssembly、索引元信息和片段文件，并拒绝零文档索引。缺少搜索包时构建会失败，避免再次发布一个只能显示搜索界面的版本。`Gemfile.lock` 包含 Linux 平台，以支持 Ubuntu 构建；`package-lock.json` 锁定搜索依赖。安装 Node 依赖时须保留开发依赖。

## 手动构建

```powershell
npm ci
bundle exec jekyll build
npm run search:verify
```

发布完整 `_site/`，包括其中的 `pagefind/`。生成目录无需提交到源码仓库；依赖锁文件应与源代码一起提交。

若其他构建环境强制使用 Jekyll 安全模式，需要在 Jekyll 构建后显式执行 `npm run search:index`，再执行验证和发布。自定义输出目录可使用 `node scripts/build-search.mjs <目标目录> [baseurl]` 和 `node scripts/verify-search.mjs <目标目录>`。索引 URL 不写入 baseurl；前端根据搜索包加载地址设置 baseUrl。

## 索引范围与语言

- 索引标有 `data-pagefind-body` 的单篇正文；分类聚合列表不进入索引。
- 单篇页面可用 front matter 的 `search: false` 退出索引。
- 目录、作者侧栏、页脚和前后篇导航不作为正文搜索。
- `_includes/search-metadata.html` 设置标题及 Research / Academic / Personal / Pages 分类。未来的新 URL 结构可在这里扩展；未匹配页面归为 Pages。
- 统一使用中文分词模式 `forceLanguage: zh`，让一个输入框可搜索中英文网页正文。中文按词切分，英文按关键词和前缀匹配；这不提供英文词干处理、跨语言翻译或数学符号语义匹配。
- 搜索网页上的文字。论文 PDF 文件内部文字需要额外提取后才能加入索引。

## 组件位置

- `_includes/site-search.html`：原生对话框、输入框及分类筛选。
- `assets/js/site-search.js`：按需加载 Pagefind、查询、结果片段、章节链接及键盘交互。
- `_sass/minimal-mistakes/_site-search.scss`：深浅色和移动端样式。
- `_plugins/pagefind_search.rb`、`scripts/build-search.mjs`：构建完成后生成索引。
- `scripts/verify-search.mjs`：发布前检查实际生成目录的搜索资源。
- `.github/workflows/pages.yml`：GitHub Pages 构建与部署。

默认保留 Pagefind 的输入前缀匹配；完全无命中时，引擎还可能回退到较短的已有词。使用双引号（例如 `"power"` 或 `"hypothesis testing"`）可执行精确词语 / 短语查询。

点击放大镜或使用 Ctrl / Command + K 打开搜索。Escape 关闭并恢复原来的焦点。查询结果包含命中片段和可直接跳转的章节链接。

修改主题共用 JavaScript 源文件 `assets/js/_main.js` 或 plugins 后，使用 `npm run build:js` 更新实际加载的压缩文件。
