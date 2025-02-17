# 前端主题切换方案

### 参考

[CSS主题切换方案 - lukeopen](https://www.bilibili.com/video/BV1w3411Z7jy/?spm_id_from=333.337.search-card.all.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)

[使用SASS实现主题切换 - 渡一](https://www.bilibili.com/video/BV15z4y1N7jB/?spm_id_from=333.337.search-card.all.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)

[基于CSS变量的主题切换 - 渡一](https://www.bilibili.com/video/BV1BM411Z7V3/?spm_id_from=333.337.search-card.all.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)

[How to create a theme switcher with HTML &amp; CSS - Kevin Powell)](https://www.youtube.com/watch?v=fyuao3G-2qg)

[element-plus-vite-starter - elementplus官方推荐的开源项目](https://github.com/element-plus/element-plus-vite-starter)

[前端实现Element Plus的炫酷主题切换详细过程！！](https://www.bilibili.com/video/BV1Ki421S7WB/?spm_id_from=333.337.search-card.all.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)

### 目录结构

该仓库采用monorepo的架构，着重讨论前端的主题切换的方案，下面是仓库目录的介绍：

``````
├─ .resources                      // 静态资源
├─ animation                       // 主题切换 - 动画相关
│  └─ clip                         // 主题切换 - 动画相关 - 扩张圆动画
├─ apps                            // 主题切换 - 工程化应用相关
│  ├─ cssInVue                     // 主题切换 - 工程化应用相关 - 在Vue3中使用css
│  ├─ elementplus                  // 主题切换 - 工程化应用相关 - 使用element-plus
│  └─ sassInVue                    // 主题切换 - 工程化应用相关 - 在Vue3中使用sass预处理器
├─ easy                            // 主题切换 - 简易 
│  ├─ classSwitch                  // 主题切换 - 简易 - 类名切换
│  ├─ cssFilter                    // 主题切换 - 简易 - css滤镜
│  ├─ cssVariables                 // 主题切换 - 简易 - css变量
│  ├─ dynamicLink                  // 主题切换 - 简易 - 动态链接
│  └─ modernHas                    // 主题切换 - 简易 - 现代化:has伪类
├─ readme.md                       // 文档说明
└─ shared                          // 多仓库子仓库实例共享的仓库
   └─ css                          // 共享css
      ├─ base.css                  // 共享css - 布局css
      └─ switch.css                // 共享css - 开关样式css
``````

### 目的和效果

目的：提升用户体验，个性化定制

效果：视觉上的变化

<img src="D:\FrontEndDevelopment\learn\themeSwitch\.resources\theme_ani.gif" alt="动画" style="zoom:80%;" />

### 方案

1. **动态链接**

   实现：通过改变 html link 标签的href属性实现动态修改样式

   优点：

   1. 实现了按需加载

   缺点：

   1. 动态加载样式文件，可能会因为网络问题导致样式加载过慢
   2. 可维护性较差，后续新增或修改主题较为麻烦
2. **类名切换**

   实现：提前写好样式，通过类名切换来动态的改变样式

   优点：

   1. 相比"动态链接"，不会因为网络问题导致样式的切换延迟

   缺点：

   1. 样式文件过大时，可能导致首屏加载过慢的问题
   2. 可维护性相对较差，后续新增或修改主题较为麻烦
3. **css滤镜**

   实现：通过css的[filter](https://developer.mozilla.org/zh-CN/docs/Web/CSS/filter)来反转输入图像（[`invert()`](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/invert)）

   > 当然还有其他功能，比如：高斯模糊、调整其亮度、调整输入图像的对比度、阴影、转换为灰度图、应用色相旋转、应用透明度、改变图像饱和度、转换为深褐色
   >

   优点：

   1. 一行css实现黑色主题功能，易于维护

   缺点：

   1. 会将css所在的盒子颜色全部反转，不能实现区域的主题颜色自定义
4. **css变量+根元素类名切换（或者自定义属性变更）**

   实现：通过定义主题类名来定义css变量，切换类名使css变量生效，然后对主题定制的地方使用css变量属性来实现动态的修改样式

   > 一般来说，自定义属性为[data-*](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Global_attributes/data-*)，比如命名：data-theme
   >

   优点：

   1. 不会因为网络问题导致样式切换延迟
   2. 在需要切换主题的地方利用var绑定变量即可，不存在优先级问题
   3. 新增或修改主题方便灵活，仅需新增或修改CSS变量即可，在var绑定样式变量的地方就会自动更换

   缺点：

   1. 首屏加载时会栖牲一些时间加载样式资源
   2. 对无法操作DOM根元素的框架无法适用
5. **css变量+:has伪类**

   实现：通过自定义主题控件(比如：单选框，选择器等)，然后通过:has伪类可以获取控件状态来自定义css变量，进行css的主题定制

   优点：

   1. 相比"css变量+类名切换"更为灵活，且拥有"css变量+类名切换"的所有优点
   2. 对小程序这个操作根元素的框架同样适用，受众更广

   缺点：

   1. 需要自定义控件，相对复杂，需要更多的时间成本

**额外**

在媒体查询中，[prefers-color-scheme](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme)可以检测用户是否有将系统的主题色设置为亮色或者暗色，于是主题也可以通过这个媒体查询的值来动态改变

实现：通过[matchMedia](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/matchMedia)来获取prefers-color-scheme的值，当主题为跟随系统时，动态监听这个值的变化，来动态改变主题（最普遍的是采用**css变量+根元素类名切换（或者自定义属性变更）**）

### 特定方案

#### **Vue**

1. **根元素类名切换（或者自定义属性变更）+`v-bind`**

   实现：通过JavaScript自定义主题对象（或Map等），然后根据根元素类名（或者自定义属性）来确定主题，通过在.vue文件中的style标签的v-bind来动态绑定JavaScript的主题变量来实现

   优点：

   1. 与"css变量+类名切换"具有相似的优点

   缺点：

   1. 对于大型项目，多个主题的样式需要在编译阶段全部打包，可能导致初始加载的 CSS 文件变大，从而导致开发体验降低
   2. 只能在vue项目中使用

#### sass预处理器

> sass是一门编译型语言，通过编译工具将sass转换为css，通过sass的语法可以帮助我们写更少的css来实现对应的功能

实现：通过sass的map定义主题变量，定义混入遍历主题map，为每个主题生成作用域样式，然后用[&amp;](https://sass.nodejs.cn/documentation/style-rules/parent-selector/)(父选择器 - sass特有)在使用该混入时能选择到该主题下的元素，同时定义当前主题和sass函数在作用域中能够获取当前的主题变量，来实现动态的修改样式

优点：

1. 输出css样式是静态的，无需动态计算样式，大幅提升运行时性能
2. 结构清晰，扩展性和可维护性强

缺点：

1. 需要构建工具转换，比如：vite（默认支持）、webpack
2. 具有一定的学习成本，实现需要理解sass的语法，才能在scss（或sass）中使用

#### Vue+ElementPlus

> element-plus是vue3的常用组件库，它的样式大部分是用sass写的，而且他们用sass写的工程很大，文档有提到过组件库的[主题化](https://element-plus.org/zh-CN/guide/theming.html),这里也是参考文档推荐的一个开源项目[element-plus-vite-starter](https://github.com/element-plus/element-plus-vite-starter)

这里构建工具采用的是vite

实现：

1. 使用官方推荐的[自定义命名空间](https://element-plus.org/zh-CN/guide/namespace.html)组件来命名css变量的前缀（默认是el）
2. 通过sass的@forward来引入样式并重命名命名空间（与上面一致）
3. 对默认主题、黑色主题进行定制化
4. 通过脚手架配置，在sass编译前插入这些组件库的配置样式
5. 在全局样式文件（注意这个样式文件必须是scss或者sass）中引入element-plus的样式
6. 对组件库外的组件进行css变量配置（使用element-plus提供的css变量或者自己定义的css变量）

### 动画

1. 扩张圆动画（随机起的，不知道该叫啥🤣）

   默认主题切换使用的是**css变量+根元素类名切换（或者自定义属性变更）**这种，其他的也行，在这个过程中添加了这个动画

   示例采用的是复选框

   实现：

   1. 切换主题的复选框在mouseenter时获取屏幕坐标，来确定扩张圆的圆心和半径
   2. 在复选框状态被改变时，通过[视图过渡 - startViewTransition](https://developer.mozilla.org/zh-CN/docs/Web/API/Document/startViewTransition)的方式调整根元素的data-theme的值
   3. 再视图过渡返回的实例上兑现 伪元素树创建且过渡动画即将开始的Promise
   4. 通过[`Element`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element)的 [animate](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/animate)对**暗色主题**执行动画，第一个参数传入关键帧，第二个参数传入配置，比如说：动画的时间（duration），指定动画运用在哪个伪元素（pseudoElement）

      > 注意：
      >
      > 1. 需要将新旧的过渡图层的动画置为空，因为默认的 CSS 动画是从新状态从旧状态上方“擦除”的，而不是过渡 => 参考：[ViewTransition：ready 属性](https://developer.mozilla.org/zh-CN/docs/Web/API/ViewTransition/ready)
      >
      >    1. **视图过渡 API 的工作方式**：
      > 2. 当您使用 `document.startViewTransition()` 时，浏览器会创建两个视图：旧视图和新视图。
      > 3. 旧视图是过渡开始前的视图，新视图是过渡结束后的视图。
      > 4. 在过渡过程中，这两个视图会短暂地同时存在。
      >
      > 所以从暗色主题切换成亮色主题时，这里有一个关键点：在过渡开始时，`data-theme` 属性已经更新为 `"light"`，这意味着旧视图（暗色主题）已经“消失”了。浏览器需要知道如何处理这个旧视图，即使它的 `data-theme` 属性不再匹配。
      >
      > 通过设置 `html[data-theme="light"]::view-transition-old(root)` 的 `z-index`，您实际上是在告诉浏览器：“在从暗色主题切换到亮色主题时，即使旧视图的 `data-theme` 属性已经是 `'light'`，我仍然希望它表现得像旧视图一样，并且在堆叠顺序中位于下方。”

### 额外

与主题相关的css属性：[color-scheme](https://developer.mozilla.org/zh-CN/docs/Web/CSS/color-scheme)

与主题相关的媒体查询：[prefers-color-scheme](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme)

这些在`/apps`中有所使用
