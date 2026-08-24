# vue-sfc-file-block-marker

按 `ranges.json` 的文件路径清单处理 Vue SFC 的整块内容：

- `mark-vue-template-by-files`：处理整个 `<template>` 块，给普通开始标签插入 `data-mark-xxxxxxxx`。
- `mark-vue-script-void-by-files`：处理整个 `<script>` / `<script setup>` 块，在多个安全语句结束位置插入 `void "File.vue|script:all|random:xxxxxxxx";`。

`ranges.json` 的 value 不参与行号判断，只取 key 作为文件路径。

## 用法

```bash
node bin/mark-vue-template-by-files.js ranges.json --dry-run
node bin/mark-vue-template-by-files.js ranges.json --backup

node bin/mark-vue-script-void-by-files.js ranges.json --dry-run
node bin/mark-vue-script-void-by-files.js ranges.json --backup
```

`ranges.json` 支持对象或数组：

```json
{
  "src/views/BusinessObjective.vue": [[75, 479]],
  "src/App.vue": ["10-80"]
}
```

```json
[
  "src/App.vue",
  "src/views/Home.vue"
]
```

## 行为

- 只处理 `.vue` 文件。
- template 脚本只处理顶层 HTML `<template>` 内容，不处理 `script` / `style`、`src` 外链模板或 Pug 等非 HTML 模板。
- template 脚本按开始标签扫描并保持原行数、换行符和排版；支持多行标签及同一行多个标签。
- 内层结构性 `<template v-if>` / `<template v-else>` / `<template v-for>` 本身不加属性，其中的真实元素仍会标记，不会破坏 `v-else` 邻接关系。
- template 脚本跳过注释、插值表达式、raw-text 元素内容、结束标签，以及已经带 `data-mark-xxxxxxxx` 的单个标签。
- script 脚本只处理顶层 `<script>` / `<script setup>` 内容，不处理 `template` / `style`。
- script 脚本会跳过 directive 和 import，支持多行 import，在完整语句结束后尽量插入多个 void。
- script 脚本会处理函数、方法、普通代码块内部的安全语句边界；避免插进 import、未闭合函数参数、数组字面量、多行链式调用和 `else/catch/finally/while` 续接位置。
- 两个脚本都支持 `--dry-run` 预览和 `--backup` 写入前生成 `.bak`。
- 两个脚本重复运行不会重复插入已有标记。

## 测试

```bash
npm test
```
