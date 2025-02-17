import { ref } from "vue"

enum ThemeType {
  Light = 'light',
  Dark = 'dark',
  OS = 'os'
}
type ThemeValue = `${ThemeType}`
// 这个媒体查询只支持三个值：no-preference/light/dark，参考链接：https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme
const prefers = matchMedia('(prefers-color-scheme: dark)')

export default function useTheme() {
  const enum themeStorage {
    Key = '__theme__'
  }

  const theme = ref<ThemeValue>((localStorage.getItem(themeStorage.Key) as ThemeType) || 'light')

  function setTheme(val: ThemeValue) {
    theme.value = val
    localStorage.setItem(themeStorage.Key, val)
    if (val === ThemeType.OS) {
      followOS()
      prefers.addEventListener('change', followOS)
    } else {
      document.documentElement.dataset.theme = val
      prefers.removeEventListener('change', followOS)
    }
  }

  function followOS() {
    document.documentElement.dataset.theme = prefers.matches ? ThemeType.Dark : ThemeType.Light
  }
  return {
    theme,
    setTheme
  }
}

export type {
  ThemeType,
  ThemeValue
}