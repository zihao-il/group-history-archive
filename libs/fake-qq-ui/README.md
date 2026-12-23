# Fake QQ UI

一个全方位模仿 QQ NT 的聊天气泡样式与功能的 VUE 组件库

> [!NOTE]  
> 全方位模仿：大部分样式来自与 QQ NT for Windows，部分样式经修改

[![npm](https://img.shields.io/npm/v/fake-qq-ui)](https://www.npmjs.com/package/fake-qq-ui)

## 已实现

- 纯文本消息
- 图文消息
- 图片消息
- 图片文件消息
- 视频消息（QVideo：封面海报、时长与大小展示、点击播放）
- 文件消息
- 引用（回复）消息
- QQ 红包（QRedPacket：拼手气/专属/口令红包样式）
- 结构化卡片与链接分享（QCard：水平图文/垂直大图、应用与来源标注）
- 消息表情表态（Reactions：对标 QQ NT 气泡底部表情胶囊、选中激活态、计数）
- 消息发送状态与时间（发送中旋转动效、发送失败感叹号与重试、气泡时间显示）
- 语音
  - 点击播放
  - 进度条显示音频音量大小
  - 显示音频时长
  - 动态音频气泡长度
  - 播放动画
  - 播放时点击暂停
  - 右键显示“语音转文本”内容
- 合并转发消息

## 注意事项

- 本项目大量 HTML 和 CSS 来自 QQ
- 内置的 **QHeader** 与 **QMain** 组件不一定适合所有人，你可以使用自己的聊天窗口样式包裹消息组件
- 气泡颜色默认为白色，因此背景建议使用很淡的灰色

## 使用方法

安装组件库：

```sh
pnpm add fake-qq-ui
```

可以[注册为全局组件](#注册为全局组件)，也可以[手动按需导入组件](#手动导入)。默认使用预编译 CSS，无需安装 Sass；原有 `styles/light.scss`、`styles/dark.scss` 路径仍可用。

> **样式文件清单（0.3.5 起固定）**：`styles/style.css`（组件样式，必须）、`styles/light.css`、`styles/dark.css`（主题变量）。
> 同时保留 `styles/fake-qq-ui.css` 作为 `style.css` 的兼容别名，以及 `styles/light.scss`、`styles/dark.scss` 源文件。
> 若样式路径导入失败（报 `Failed to resolve import`），整个组件库的样式都不会生效、页面看起来像「CSS 没加载」，请先确认包的版本与文件名是否匹配。

### 注册为全局组件

1. 在你项目的入口文件（如 `main.ts`）文件中添加以下内容：

   ```js
   // main.ts
   import { FakeQQUI } from 'fake-qq-ui'

   import 'fake-qq-ui/styles/style.css' // 导入基础样式（必须）
   import 'fake-qq-ui/styles/light.css' // 导入浅色模式的 CSS（必须）
   import 'fake-qq-ui/styles/dark.css' // 导入深色模式的 CSS（可选）

   // const app = createApp(App)
   app.use(FakeQQUI)
   ```

   > 深色模式仅支持在 html 根元素的 class 中添加 `dark` 类，不支持媒体查询

2. 为全局组件提供编辑器类型支持，下面两种方法二选一即可。

   1. 修改你的 `tsconfig.json` 中的 `types` 字段，添加 `fake-qq-ui/client`，如：

      ```json
      "types": ["node", "fake-qq-ui/client"]
      ```

   2. FakeQQUI 在 `fake-qq-ui/client.d.ts` 中所有组件提供了全局类型支持。你可以在你的 `env.d.ts` 或任意类型声明文件中添加如下内容：

      ```js
      /// <reference types="fake-qq-ui/client" />
      ```

3. 在你的页面中直接使用各个组件，详见[API文档](api.md)

   ```html
   <template>
     <div>
       <q-text name="[bot] 机器人" tag="LV96 机器人" tag-color="purple" is-bot>
         今天天气不错
       </q-text>
     </div>
   </template>
   ```

### 手动导入

1. 在你项目的入口文件（如 `main.ts`）文件中添加以下内容：

   ```js
   // main.ts
   import 'fake-qq-ui/styles/style.css' // 导入基础样式（必须）
   import 'fake-qq-ui/styles/light.css' // 导入浅色模式的 CSS（必须）
   import 'fake-qq-ui/styles/dark.css' // 导入深色模式的 CSS（可选）
   ```

   > 深色模式仅支持在 html 根元素的 class 中添加 `dark` 类，不支持媒体查询

2. 在你的页面中导入和使用组件，详见[API文档](api.md)

   ```html
   <script setup lang="ts">
   import { QText } from 'fake-qq-ui'
   </script>
   <template>
     <div>
       <q-text name="[bot] 机器人" tag="LV96 机器人" tag-color="purple" is-bot>
         今天天气不错
       </q-text>
     </div>
   </template>
   ```

### VitePress

在 `.vitepress/theme/index.ts` 中载入样式并注册组件。VitePress 默认主题通过 `html.dark` 切换模式，导入 `dark.css` 即可跟随：

```ts
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { FakeQQUI } from 'fake-qq-ui'
import 'fake-qq-ui/styles/style.css'
import 'fake-qq-ui/styles/light.css'
import 'fake-qq-ui/styles/dark.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(FakeQQUI)
  }
} satisfies Theme
```

随后可在 Markdown 中直接使用组件，无需 `<ClientOnly>`：

```md
<QMain>
  <QTip is-time>今天 20:12</QTip>
  <QText name="机器人" tag="助手" tag-color="purple" is-bot :reactions="[{ emoji: '👍', count: 3, active: true }]">今天天气不错</QText>
  <QText name="我" self time="20:13">明天一起出门吧！</QText>
  <QTip>小明撤回了一条消息</QTip>
</QMain>
```

只想在某个页面使用时，保留样式导入，在该 Markdown 页面的 `<script setup>` 中 `import { QText } from 'fake-qq-ui'`，无需全局注册。

> **本地 `file:` / `link:` 安装时注意**：若用 `"fake-qq-ui": "file:libs/fake-qq-ui"` 这类方式引用本地构建产物，
> 更新组件库后请清一次 `docs/.vitepress/cache`，或在 `vite.optimizeDeps.exclude` 中排除它：
>
> ```ts
> vite: {
>   optimizeDeps: { exclude: ['fake-qq-ui'] }
> }
> ```
>
> 否则 Vite 会继续使用过期的预构建缓存：运行时是旧版组件（旧 `scopeId`），而 `style.css` 是新版（新 `scopeId`），
> 两者对不上会导致头像、气泡、网格布局等所有 scoped 样式失效——现象和「CSS 没加载」一模一样。

### 组件 API

参阅 [API.md](./api.md)
