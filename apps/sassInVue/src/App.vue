<script setup lang="ts">
import useTheme, { type ThemeType } from './hooks/useTheme'

const themeMap = new Map<ThemeType, object>([
  ['os', { toString: () => '跟随系统' }],
  ['light', { toString: () => '亮色主题' }],
  ['dark', { toString: () => '黑色主题'}]
])
const { theme } = useTheme()

function toggleTheme(event: any) {
  theme.value = event.target.value
}
</script>

<template>
  <div class="page">
    <div>当前主题：{{ theme }}</div>
    <select name="theme" id="select-theme" @input="toggleTheme">
      <option v-for="([key, val]) of Array.from(themeMap)" :value="key" :key="key" :selected="theme === key">
        <span>{{ val }}</span>
      </option>
    </select>
  </div>
</template>

<style scoped lang="scss">
@use './styles/themes/output' as *;

.page {
  height: 100%;
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
}

#select-theme {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translate(-55%, 0);
  @include theme-use {
    background-color: theme-getVar('bg3');
    color: theme-getVar('text-color');
  }
  appearance: menulist;
  > option {
    background-color: inherit;
    color: inherit;
  }
}
</style>
