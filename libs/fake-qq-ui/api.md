# API 参考

> 下文中属性默认值为 undefined 或其他内容代表该属性可选

## 注意事项

### TagColor

TagColor 是一个几乎所有组件都拥有的参数，用于群头衔。

其类型为 `QTagColors | keyof typeof QTagColors | QTagCustomize`

其中 QTagColor 是一个 enum，用于消息中名字后面的`管理员`、`群头像`等 tag
中，原型位于 `lib/QTagColors.d.ts` 中，你可以使用
`import { QTagColors } from 'fake-qq-ui'` 来导入，其包含以下几种颜色：

- `sage_green`：鼠尾草绿
- `red`：红色
- `orange`：橙色，用于群主
- `purple`：紫色，用于自定义头衔
- `blue`：蓝色，用于管理员
- `grey`：灰色，用于群等级

而 QTagCustomize 则是一个 interface，使用时传入一个对象。

### 通用消息属性（所有消息组件均支持）

所有继承自消息基类的组件（`QText`, `QImage`, `QFile`, `QReply`, `QVoice`, `QVoiceLegacy`, `QForward`, `QVideo`, `QRedPacket`, `QCard` 等）均支持以下通用属性：

| 属性      | 说明                                                              | 类型                                         | 默认值    |
| --------- | ----------------------------------------------------------------- | -------------------------------------------- | --------- |
| time      | 消息时间（显示在昵称旁，如 `'20:12'`）                            | `string`                                     | undefined |
| status    | 消息状态：`'pending'`（发送中转圈）、`'failed'`（失败叹号可重试） | `'pending' \| 'sending' \| 'failed' \| 'error' \| 'success'` | undefined |
| reactions | 表情表态列表（气泡下方的贴表情药丸胶囊）                          | `QReaction[]`                                | undefined |

可用 `import type { QReaction, QMessageProps } from 'fake-qq-ui'` 导入表态和通用消息类型。`QReaction` 类型定义如下：

```ts
interface QReaction {
  emoji?: string // 表情符号（如 '👍', '❤️'）
  icon?: string // 图片表情 URL
  count: number // 表态数量
  active?: boolean // 当前用户是否已参与表态（高亮显示）
  id?: string | number
}
```

支持的事件：
- `@retry`: 点击发送失败红色感叹号时触发。由调用方处理重发并更新 `status`，组件不会发送网络请求。
- `@reaction-click`: 点击某个表情胶囊时触发，参数为当前 `QReaction` 对象。由调用方更新 `active` 和 `count`。

用法如下：

```vue
<script setup lang="ts">
import { QTagColors } from 'fake-qq-ui'
</script>

<template>
  <!-- 传入字符串 -->
  <q-text name="你" tag="群主" tag-color="orange">Something...</q-text>
  <!-- 传入 QTagColors -->
  <q-text name="我" tag="管理员" :tag-color="QTagColors.blue">Something...</q-text>
  <!-- 传入满足 QTagCustomize 对象 -->
  <q-text name="他" tag="猜猜我是谁" :tag-color="{ backgroundColor: '#222', color: '#fff' }">
    Something...
  </q-text>
</template>
```

## QHeader

一个仿 macOS 的标题栏。

### QHeader 插槽

| 插槽名  | 说明 |
| ------- | ---- |
| default | 标题 |

## QMain

一个带有基础样式的容器，用于容纳消息组件（非必须）。

### QMain 插槽

| 插槽名  | 说明             |
| ------- | ---------------- |
| default | 内部包裹消息组件 |

## QText

纯文本消息、图文消息。

### QText 插槽

| 插槽名  | 说明     |
| ------- | -------- |
| default | 图文内容 |

- 换行请使用 `<br />`
- 图片请使用 `<img />`
- 链接请使用 `<a>link<a/>`
- @ 请使用 `<a at>@user</a>`

### QText 属性

| 属性         | 说明                                         | 类型      | 默认值          |
| ------------ | -------------------------------------------- | --------- | --------------- |
| self         | 是否是浏览者视角发送（即消息是否在右边）     | `boolean` | false           |
| isBot        | 是否为机器人消息                             | `boolean` | false           |
| name         | 用户名                                       | `string`  | -               |
| avatar       | 头像来源地址                                 | `string`  | undefined       |
| tag          | 群头衔内容，留空则表示没有头衔               | `string`  | undefined       |
| tagColor     | 群头像颜色，留空即为灰色                     | `enum`    | QTagColors.grey |
| maxImgWidth  | 图文消息中图片的最大宽度（防止过大影响观感） | `string`  | 230px           |
| maxImgHeight | 图文消息中图片的最大高度（防止过大影响观感） | `string`  | 250px           |

## QImage

图片消息、图片文件。

### QImage 属性

| 属性        | 说明                                                           | 类型      | 默认值          |
| ----------- | -------------------------------------------------------------- | --------- | --------------- |
| self        | 是否是浏览者视角发送（即消息是否在右边）                       | `boolean` | false           |
| isBot       | 是否为机器人消息                                               | `boolean` | false           |
| name        | 用户名                                                         | `string`  | -               |
| avatar      | 头像来源地址                                                   | `string`  | undefined       |
| tag         | 群头衔内容，留空则表示没有头衔                                 | `string`  | undefined       |
| tagColor    | 群头像颜色，留空即为灰色                                       | `enum`    | QTagColors.grey |
| src         | 图片来源地址                                                   | `string`  | -               |
| isFile      | 是否是文件形式的图片                                           | `boolean` | false           |
| fileName    | 图片文件名（当且仅当 `isFile` 为 true 时起作用）               | string    | undefined       |
| fileSize    | 图片文件大小（当且仅当 `isFile` 为 true 时起作用）             | string    | undefined       |
| canDownload | 用户点击时是否下载该图片（当且仅当 `isFile` 为 true 时起作用） | `boolean` | true            |
| maxWidth    | 图文图片的最大宽度（防止过大影响观感）                         | `string`  | 230px           |
| maxHeight   | 图文图片的最大高度（防止过大影响观感）                         | `string`  | 250px           |

## QFile

文件消息。

### QFile 属性

| 属性        | 说明                                     | 类型      | 默认值          |
| ----------- | ---------------------------------------- | --------- | --------------- |
| self        | 是否是浏览者视角发送（即消息是否在右边） | `boolean` | false           |
| isBot       | 是否为机器人消息                         | `boolean` | false           |
| name        | 用户名                                   | `string`  | -               |
| avatar      | 头像来源地址                             | `string`  | undefined       |
| tag         | 群头衔内容，留空则表示没有头衔           | `string`  | undefined       |
| tagColor    | 群头像颜色，留空即为灰色                 | `enum`    | QTagColors.grey |
| fileName    | 文件名                                   | string    | undefined       |
| fileSize    | 文件大小                                 | string    | undefined       |
| fileSrc     | 文件链接                                 | `string`  | -               |
| iconSrc     | 文件图标来源地址                         | `string`  | -               |
| canDownload | 用户点击时是否下载该文件                 | `boolean` | true            |

## QTip

提示文本。  
（如戳一戳、撤回提示、时间等）

### QTip 插槽

| 插槽名  | 说明     |
| ------- | -------- |
| default | 文字内容 |

- 链接、@ 请使用 `<a>content</a>`

### QTip 属性

| 属性   | 说明                                                | 类型      | 默认值 |
| ------ | --------------------------------------------------- | --------- | ------ |
| isTime | 暂时内容是否是时间（当设为 true 时 CSS 有略微区别） | `boolean` | false  |

## QReply

引用（回复）消息。

### QReply 插槽

| 插槽名  | 说明     |
| ------- | -------- |
| default | 图文内容 |

> 与 QText 组件用法一致

### QReply 属性

| 属性          | 说明                                       | 类型      | 默认值          |
| ------------- | ------------------------------------------ | --------- | --------------- |
| self          | 是否是浏览者视角发送（即消息是否在右边）   | `boolean` | false           |
| isBot         | 是否为机器人消息                           | `boolean` | false           |
| name          | 用户名                                     | `string`  | -               |
| avatar        | 头像来源地址                               | `string`  | undefined       |
| tag           | 群头衔内容，留空则表示没有头衔             | `string`  | undefined       |
| tagColor      | 群头像颜色，留空即为灰色                   | `enum`    | QTagColors.grey |
| target        | 被回复用户的昵称                           | `string`  | -               |
| replyText     | 被回复的文字                               | `string`  | ''              |
| replyImageUrl | 被回复的图片来源地址（有图片时不显示文字） | `string`  | undefined       |
| replyImageAlt | 被回复的图片描述                           | `string`  | undefined       |
| maxImgWidth   | 被回复的图片的最大宽度                     | `string`  | '200px'         |
| maxImgHeight  | 被回复的图片的最大高度                     | `string`  | '220px'         |

## QVoice / QVoiceLegacy

语音消息。

> [!IMPORTANT]
>
> 1. QVoice 组件使用现代的 AudioContext 实现，加载时会先使用 [Fetch API](https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API)
>    下载音频后分析得到音频强度分布，因此 src 参数中的地址不能出现跨域访问（除非对方站点允许你跨域）
> 2. 由于 QVoice 组件使用 AudioContext 实现，因此首次加载时会在浏览器控制台输出警告信息，为正常现象
> 3. QVoiceLegacy 组件为使用 `<audio>` 标签实现的旧组件，该实现方式不支持在展示语音强度分布，
>    所展示效果为每次加载时随机生成

### QVoice / QVoiceLegacy 属性

| 属性     | 说明                                     | 类型      | 默认值                 |
| -------- | ---------------------------------------- | --------- | ---------------------- |
| self     | 是否是浏览者视角发送（即消息是否在右边） | `boolean` | false                  |
| isBot    | 是否为机器人消息                         | `boolean` | false                  |
| name     | 用户名                                   | `string`  | -                      |
| avatar   | 头像来源地址                             | `string`  | undefined              |
| tag      | 群头衔内容，留空则表示没有头衔           | `string`  | undefined              |
| tagColor | 群头像颜色，留空即为灰色                 | `enum`    | QTagColors.grey        |
| src      | 语音文件 URL                             | `string`  | -                      |
| text     | 语音转文字结果                           | `string`  | `[呃，什么都没有听到]` |
| volume   | 音量                                     | `number`  | `1.0`                  |

### 转文字交互

- 桌面端右键语音气泡，或触屏端长按语音气泡约 500ms，可打开操作菜单并选择“转文字”。
- 选择后菜单关闭，气泡下方显示 `text` 属性内容；点文字区域的收起图标后可再次通过右键或长按打开菜单。
- 点击语音播放会关闭操作菜单；已展开的文字保持显示。
- `text` 仅用于展示调用方传入的转写结果，组件不会自动识别音频。

## QForward

合并转发消息。点击卡片可打开聊天记录弹窗，支持关闭按钮、Esc 和点击遮罩关闭。

### QForward 插槽

| 插槽名  | 说明 |
| ------- | ---- |
| default | 完整聊天记录，可直接放入任意消息组件，也可嵌套另一个 QForward |

提供默认插槽时，卡片按插槽内的消息数量计数，`contents` 仅作为文字摘要；不提供插槽时，展开后将 `contents` 中的每一项作为文字消息展示。详情在打开后才挂载，关闭时卸载。

`QText`、`QImage`、`QFile`、`QReply`、`QVoice`、`QVoiceLegacy`、`QVideo`、`QRedPacket`、`QCard`、`QTip` 和 `QForward` 等组件的用法与直接放在 `QMain` 中一致。

`contents` 可以省略，此时卡片展示标题和消息数量。

```vue
<q-forward name="小明" :contents="['小红：你好', '小明：[图片]', '小红：[聊天记录]']">
  <q-text name="小红">你好</q-text>
  <q-image name="小明" src="/photo.png" />
  <q-forward name="小红" title="更早的聊天记录">
    <q-text name="小明">这是一条嵌套转发的消息</q-text>
  </q-forward>
</q-forward>
```

### QForward 属性

| 属性     | 说明                                     | 类型       | 默认值           |
| -------- | ---------------------------------------- | ---------- | ---------------- |
| self     | 是否是浏览者视角发送（即消息是否在右边） | `boolean`  | false            |
| isBot    | 是否为机器人消息                         | `boolean`  | false            |
| name     | 用户名                                   | `string`   | -                |
| avatar   | 头像来源地址                             | `string`   | undefined        |
| tag      | 群头衔内容，留空则表示没有头衔           | `string`   | undefined        |
| tagColor | 群头像颜色，留空即为灰色                 | `enum`     | QTagColors.grey  |
| title    | 合并转发标题                             | `string`   | `群聊的聊天记录` |
| contents | 卡片文字摘要；无默认插槽时也作为完整内容   | `string[]` | `[]`             |

## QVideo

视频消息组件（对标 QQ NT 视频封面、时长显示与点击播放交互）。

### QVideo 属性

| 属性        | 说明                                                       | 类型               | 默认值          |
| ----------- | ---------------------------------------------------------- | ------------------ | --------------- |
| self        | 是否是浏览者视角发送（即消息是否在右边）                   | `boolean`          | false           |
| isBot       | 是否为机器人消息                                           | `boolean`          | false           |
| name        | 用户名                                                     | `string`           | -               |
| avatar      | 头像来源地址                                               | `string`           | undefined       |
| tag         | 群头衔内容，留空则表示没有头衔                             | `string`           | undefined       |
| tagColor    | 群头像颜色，留空即为灰色                                   | `enum`             | QTagColors.grey |
| poster      | 视频封面图片 URL                                           | `string`           | undefined       |
| src         | 视频播放地址（提供时点击气泡内即可原位播放）               | `string`           | undefined       |
| duration    | 视频时长（可传秒数如 `24` 或字符串 `'0:24'`）              | `number \| string` | undefined       |
| fileSize    | 视频文件大小（如 `'5.8MB'`）                               | `string`           | undefined       |
| maxWidth    | 最大宽度                                                   | `string`           | `'260px'`       |
| maxHeight   | 最大高度                                                   | `string`           | `'320px'`       |

### QVideo 事件

- `@click`: 点击视频气泡时触发
- `@play`: 点击播放时触发

## QRedPacket

QQ 红包消息组件，提供拼手气、专属和口令三种竖版红包样式。

### QRedPacket 属性

| 属性     | 说明                                                         | 类型                                                     | 默认值                 |
| -------- | ------------------------------------------------------------ | -------------------------------------------------------- | ---------------------- |
| self     | 是否是浏览者视角发送（即消息是否在右边）                     | `boolean`                                                | false                  |
| isBot    | 是否为机器人消息                                             | `boolean`                                                | false                  |
| name     | 用户名                                                       | `string`                                                 | -                      |
| avatar   | 头像来源地址                                                 | `string`                                                 | undefined              |
| tag      | 群头衔内容，留空则表示没有头衔                               | `string`                                                 | undefined              |
| tagColor | 群头像颜色，留空即为灰色                                     | `enum`                                                   | QTagColors.grey        |
| title    | 红包祝福语 / 口令内容                                        | `string`                                                 | `'恭喜发财'`            |
| variant  | 红包样式：`'lucky'` / `'exclusive'` / `'command'`             | `'lucky' \| 'exclusive' \| 'command'`                    | `'lucky'`              |
| opened   | 是否已领取                                                   | `boolean`                                                | false                  |

### QRedPacket 事件

- `@click`: 点击红包卡片时触发

## QCard

结构化卡片与链接分享消息组件（对标 QQ 小程序、B站/网页卡片、音乐卡片）。

### QCard 属性

| 属性        | 说明                                                   | 类型                             | 默认值          |
| ----------- | ------------------------------------------------------ | -------------------------------- | --------------- |
| self        | 是否是浏览者视角发送（即消息是否在右边）               | `boolean`                        | false           |
| isBot       | 是否为机器人消息                                       | `boolean`                        | false           |
| name        | 用户名                                                 | `string`                         | -               |
| avatar      | 头像来源地址                                           | `string`                         | undefined       |
| tag         | 群头衔内容，留空则表示没有头衔                         | `string`                         | undefined       |
| tagColor    | 群头像颜色，留空即为灰色                               | `enum`                           | QTagColors.grey |
| title       | 卡片主标题（超出两行自动省略）                         | `string`                         | -               |
| desc        | 卡片简介 / 描述（超出两行自动省略）                    | `string`                         | undefined       |
| icon        | 缩略图 / 小图标 URL（用于水平布局右侧或应用图标）      | `string`                         | undefined       |
| cover       | 封面大图 URL（用于垂直布局顶部大图）                   | `string`                         | undefined       |
| source      | 来源名称（如 `'QQ小程序'`、`'哔哩哔哩'`、`'网页分享'`） | `string`                         | `'网页分享'`    |
| sourceIcon  | 来源左侧小图标 URL（未提供时使用默认分享小图标）       | `string`                         | undefined       |
| href        | 跳转链接（设置后点击卡片可在新窗口打开）               | `string`                         | undefined       |
| layout      | 布局模式：`'horizontal'`（水平图文） / `'vertical'`（垂直大图） | `'horizontal' \| 'vertical'`     | `'horizontal'`  |

### QCard 事件

- `@click`: 点击卡片时触发
