import { nextTick, ref, unref, watch } from 'vue'

enum ThemeType {
  Dark = 'dark',
  Light = 'light'
}
type ThemeValue = `${ThemeType}`

// 1.定义响应式主题变量
// 2.获取主题初始值
// 3.设置主题变量，存储到localstorage
// 4.清空DOM根节点的所以类名，添加主题类名
// 5.监听主题变量变化，有变化执行3和4
function useTheme() {
  enum themeStorage {
    Key = '__theme__'
  }
  const theme = ref<ThemeValue>()

  watch(theme, (cur) => {
    console.log(cur)
    setTheme(cur as ThemeValue)
  })

  // 获取主题初始值
  // 从localStorage中取theme值，若没有，进行下一步
  // 从css中colorScheme获取其theme值，若没有，进行下一步
  // 默认取为light
  if (getLocalStorageThemeVal() !== null) {
    theme.value = getLocalStorageThemeVal() as ThemeValue
  } else {
    getDocumentColorScheme((val: string) => {
      if ((Object.values(ThemeType) as string[]).includes(val)) {
        theme.value = val as ThemeValue
      } else {
        theme.value = 'light'
      }
    })
  }


  function setTheme(val: ThemeValue) {
    theme.value = val
    setLocalStorageThemeVal(val)
    clearDocumentElementClassNames()
    switch (val) {
      case ThemeType.Dark:
        document.documentElement.classList.add(ThemeType.Dark)
        break
      case ThemeType.Light:
        break
      default: undefined
    }
  }

  function toggleTheme() {
    if (unref(theme) === ThemeType.Dark) {
      theme.value = ThemeType.Light
    } else {
      theme.value = ThemeType.Dark
    }
  }

  function getLocalStorageThemeVal() {
    return localStorage.getItem(themeStorage.Key) as (ThemeValue | null)
  }

  function setLocalStorageThemeVal(val: ThemeValue) {
    localStorage.setItem(themeStorage.Key, val)
  }

  // 清空html根元素上所有的类名
  function clearDocumentElementClassNames() {
    const classNames = document.documentElement.className.split(' ').filter(item => Boolean(item))
    while (classNames.length !== 0) {
      document.documentElement.classList.remove((classNames as any[]).pop())
    }
  }

  function getDocumentColorScheme(callback: Function) {
    nextTick(() => {
      const colorScheme = getComputedStyle(document.documentElement).colorScheme
      callback(colorScheme)
    })
  }

  return {
    theme,
    toggleTheme
  }
}

export {
  useTheme
}