import { ref, reactive, h, type VNode, render, watch, nextTick, unref } from "vue"
import { useToggle } from '@vueuse/core'

type ModeState = "true" | "false"

interface ModeParams {
  val: ModeState
  tooltip: () => string
  text: [string, string]
}

enum ControlMode {
  storageKey = '__control_mode__'
}

const mode = reactive<ModeParams>({
  text: ['非受控模式', '受控模式'],
  tooltip() {
    const vnode: VNode = h('div', [
      h('div', [
        h('strong', { style: 'font-size: 14px; margin-right: 5px' }, '受控模式'),
        '由于element-plus只对黑色模式设置了color-scheme，所以受控模式下，操作系统不会对用户界面进行调整。'
      ]),
      h('div', [
        h('strong', { style: 'font-size: 14px; margin-right: 5px' }, '非受控模式'),
        '默认情况下，element-plus的黑色模式会在html.dark设置color-scheme: dark，操作系统会对用户界面进行调整，包括：表单控件、滚动条和 CSS 系统颜色的使用值'
      ]),
    ])
    const container = document.createElement('div')
    render(vnode, container)
    return container.innerHTML
  },
  val: "false"
})
const beControled = ref<ModeState>(localStorage.getItem(ControlMode.storageKey) as ModeState || mode.val)
const toggleBeControled = useToggle(beControled)

function modifyDefaultStyle() {
  let classList: string[] = []
  // 非受控模式下，修改color-scheme属性值为默认值
  if (unref(beControled) === 'true') {
    nextTick(() => {
      document.documentElement.style.colorScheme = 'normal'
      console.log(document.documentElement.style.colorScheme);
    })
  }
  // 受控模式下，修改color-scheme属性值为默认行为
  else if (unref(beControled) === 'false') {
    nextTick(() => {
      classList = Array.from(document.documentElement.classList)
      if (classList.includes('dark')) {
        document.documentElement.style.colorScheme = 'dark'
      } else {
        document.documentElement.style.colorScheme = 'light'
      }
    })
  }
}

// 对控制模式做存储
watch(() => beControled.value, (cur, pre) => {
  if (cur !== pre) {
    localStorage.setItem(ControlMode.storageKey, String(cur))
  }
}, {
  immediate: true
})

export default {
  toggleBeControled,
  mode,
  modifyDefaultStyle
}

export {
  beControled
}