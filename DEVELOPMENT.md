# 下一站 · 开发说明

纯主题，使用 NextTodo 插件 API 1.3。没有运行时脚本，示例事项归宿主管理。

## 本地构建

使用 Node.js 22.12 或更新版本和 pnpm，在项目目录运行：

```sh
pnpm install --frozen-lockfile
pnpm assets
pnpm test
pnpm build
pnpm check
```

把生成的 `dist/plugin.zip` 导入 NextTodo，在外观中选择“下一站”，从主题选项换乘线路。调整配置后可用 `pnpm dev` 配合网页版或桌面端的插件开发者模式预览。更换截图、版本、说明后要重新打包。标签发布使用与本地相同的官方打包器。

## 修改入口

- `tools/theme.json`：共用色板、控件、间距、勾选方式及插件资料。版本取自 `package.json`。唯一主题为 `next-station`，由生成器向 `line` 选项写入五组颜色覆盖和昼夜 `images`，首项云城线也是主题默认值。不要设置优先于图片的 `background-1` 渐变。API 1.3 的 `header` 和 `empty` 只能由各线路共享。
- `design/lines.js`：五线色值、中央站、列车和目的地的矢量绘图源。背景按中心裁切，主体保持在手机和电脑的共同可见区域。运行 `pnpm assets` 后，用浏览器打开同目录的 `下一站-线路图鉴.html` 预览，保留相邻绘图脚本与项目 `images/`。图鉴不在安装包内。
- `tools/assets.mjs`：用 `pnpm assets` 重新生成 `plugin.json`、`images/`、`icons/`、`icon.svg` 和 `sounds/`。不要手改生成文件。修改后一起提交源码和产物。
- `tools/test.mjs`：检查主题、选项、颜色组、插画唯一性、资源格式和音频边界。官方 `pnpm check` 另行检查各组选项合并后的对比度及社区列表规范。
- `screenshots/`：`lines.png` 为昼夜插画对照图，其余为网页体验版示例。更新时在空白体验库中放入周末露营示例，完成“确定时间和人数”，检查“预订营地”与“列出物品清单”能同时变为可做。不要使用含个人事项的截图。

## 验收建议

在宽、窄窗口分别切换明暗模式和五条线路；检查搜索无结果、日历、长标题与关系图，再测试三档间距与两种勾选样式。主题不接管依赖判断、节点位置或列表顺序。音效默认由用户控制，解锁与清空需要额外启用。按[官方开发指南](https://juniexd.github.io/NextTodo/guide/plugins#发布)完成真机和语言测试。
