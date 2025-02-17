# element-plus 主题切换

### 参考

✨element-plus 主题切换示例项目（官方文档推荐）：[element-plus-vite-starter](https://github.com/element-plus/element-plus-vite-starter)

element-plus 官方文档：[自定义命名空间](https://element-plus.org/zh-CN/guide/namespace.html)、[主题](https://element-plus.org/zh-CN/guide/theming.html)、[暗黑模式](https://element-plus.org/zh-CN/guide/dark-mode.html)

### 概要

1. 主要通过`src/styles/element/index.scss` 这个样式文件以替换 Element Plus 内置的 CSS，为了防止每次热更新都会编译大量的css(sass => css)，所以使用 `scss.additionalData` 来编译所有应用与element-plus scss 变量的组件。
2. 导入element-plus的主题sass样式，这个可以在`src/styles/index.scss`中看到
3. 使用element-plus的自定义命名空间来替换element-plus应用的css变量名，`--el-xx-x--xxx` => `--?-xx-x--xxx`，需要和`src/styles/element/index.scss`这个文件重命名的`namespace`一致
4. 自定义主题hook `src/composables/theme.ts`，在`App.vue`中的 base-header 组件使用该hook，以实现自定义切换主题