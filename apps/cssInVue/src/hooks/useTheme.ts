import { ref, watchEffect } from "vue"

type ThemeType = 'light' | 'dark' | 'os'

const LOCAL_KEY = '__theme__'

const theme = ref<ThemeType>((localStorage.getItem(LOCAL_KEY) as ThemeType) || 'light')

// 这个媒体查询只支持三个值：no-preference/light/dark，参考链接：https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme
const prefers = matchMedia('(prefers-color-scheme: dark)')

function followOS() {
  document.documentElement.dataset.theme = prefers.matches ? 'dark' : 'light'
}

watchEffect(() => {
  localStorage.setItem(LOCAL_KEY, theme.value)
  if(theme.value === 'os') {
    followOS()
    prefers.addEventListener('change', followOS)
  } else {
    document.documentElement.dataset.theme = theme.value
    prefers.removeEventListener('change', followOS)
  }
})

export default function useTheme() {
  return {
    theme
  }
}

export type {
  ThemeType
}