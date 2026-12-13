# 主页访客计数器

英文主页 `/` 与中文主页 `/home_CN/` 共用一组统计。GitHub Pages 提供静态页面，Cloudflare Worker 接收主页请求并读写 D1。`scripts/` 不会进入 Jekyll 构建产物。站点构建与普通预览都无需安装 Wrangler。

## 在本地看效果

照常运行 `bundle exec jekyll serve --port 4000`，打开 [英文主页](http://localhost:4000/#home-visitors) 或 [中文主页](http://localhost:4000/home_CN/#home-visitors)。

- 默认只在当前浏览器的本地存储中记录访问日期，首次访问显示 1。刷新和切换语言仍为 1。点击「查看示例」可以测试多日曲线和环比，示例数据只存在于内存中。
- 需要多个浏览器联合测试时，在网站根目录打开另一个终端，用下面的命令启动隔离的本地 D1。以下示例使用 Node.js 24 和 Wrangler 4。

```powershell
Set-Location scripts/home-visitors
npx.cmd wrangler@4 d1 execute yikun-home-visitors --local --file schema.sql
npx.cmd wrangler@4 dev --local --ip 127.0.0.1 --port 8787 --var SITE_ORIGIN:http://localhost:4000
```

打开 [本地 D1 英文页](http://localhost:4000/?local_d1=1#home-visitors) 和 [本地 D1 中文页](http://localhost:4000/home_CN/?local_d1=1#home-visitors)。当前浏览器和另一个浏览器各访问一次，数值应增加 2。关闭 Wrangler 后，移除查询参数即可回到普通预览。

开发版不会输出远端地址。生产构建在 localhost 及其他预览域名上保持关闭。Worker 的生产配置只允许 `https://tomlee0122.github.io`，本地测试通过命令行覆盖这个值。

## 首次启用线上统计

以下步骤会在自己的 Cloudflare 账号中创建资源并发布 Worker。先确认账号，再进行部署。参考 [Cloudflare D1 入门](https://developers.cloudflare.com/d1/get-started/)。

1. 在网站根目录新开终端，进入本目录后登录，创建一次数据库。若账号中已存在该数据库，直接用现有的 ID。

   ```powershell
   Set-Location scripts/home-visitors
   npx.cmd wrangler@4 login
   npx.cmd wrangler@4 whoami
   npx.cmd wrangler@4 d1 create yikun-home-visitors --update-config=false
   ```

2. 打开同目录的 `wrangler.jsonc`，去掉 `database_id` 行前的 `//`，将占位符换成返回的数据库 UUID。保留绑定名 `DB`。不要把登录令牌或其他凭据写入网站或配置文件。
3. 初始化 D1，先做打包检查，再发布 Worker。

   ```powershell
   npx.cmd wrangler@4 d1 execute yikun-home-visitors --remote --file schema.sql
   npx.cmd wrangler@4 deploy --dry-run
   npx.cmd wrangler@4 deploy
   ```

4. 在网站根目录的 `_config.yml` 中，将 `home_visitors.endpoint` 设为部署结果中的 HTTPS 根地址，形式为 `https://yikun-home-visitors.<账号子域>.workers.dev/`。留空时生产构建不输出组件和脚本引用。
5. 通过现有 GitHub Pages 流程发布网站。现有工作流已设置 `JEKYLL_ENV=production`。打开线上主页，在浏览器网络面板确认对 Worker 根路径的 POST 返回 200，刷新页面验证去重。直接在地址栏打开 Worker 不会计数。

如果日后更换网站域名，同步更新 `_config.yml` 的 `url` 和 `wrangler.jsonc` 的 `SITE_ORIGIN`，后者应只包含协议与主机名，不带末尾斜杠。重新发布 Worker 和站点。需要暂时关闭前端时，清空 `endpoint` 后重新构建网站，历史数据保留在 D1 中。

## 数据含义与限制

- 统计从启用后的首次有效访问开始，无法补算过去的访问。按芝加哥当地日期计算，7 天与 30 天均包含今天。两个主页路径共用同一浏览器标识，范围切换不会发出新请求。
- 近 7 天、近 30 天的总数各自按整个时间段去重，折线显示每日去重人数。上一个等长区间完整且有访客时才显示环比。全部时段显示累计访客，曲线按首次到访的月份累计。数据点不足两个时收起曲线。
- 浏览器在 localStorage 保存随机 UUID。Worker 使用 SHA-256 后的标识去重，数据库不保存 IP、浏览器指纹或原始 UUID。`visitors` 长期保留哈希和首访日期，`months` 保存每月新访客汇总，每次有效写入清理 `daily` 中早于最近 60 天的明细。读写使用 [D1 批量事务](https://developers.cloudflare.com/d1/worker-api/d1-database/)。
- 一个用户换设备、使用无痕窗口或清空存储后可能被再次统计。多人共用浏览器可能只算一次。浏览器禁用存储或被识别为常见爬虫时只读取汇总。接口异常时显示暂不可用。
- 来源与路径检查可隔离日常预览和非主页流量。公开接口仍可能收到伪造请求，数字适合个人网站的趋势参考。
