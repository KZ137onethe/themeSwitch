<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { isDark, toggleDark, themeControl, beControled } from '~/composables'

function toggleTheme() {
  toggleDark()
  themeControl.modifyDefaultStyle()
}

function switchCallback() {
  themeControl.modifyDefaultStyle()
}
</script>

<template>
  <el-menu class="el-menu-demo" mode="horizontal" :ellipsis="false" router>
    <el-menu-item index="/">
      <div class="menu-header">
        <Icon icon="mynaui:box-solid" width="40" height="40"></Icon>
        <span>Element Plus</span>
      </div>
    </el-menu-item>

    <div class="mode-switch">
      <el-tooltip :content="themeControl.mode.tooltip()" :raw-content="true" placement="left" :effect="isDark ? 'dark' : 'light'">
        <Icon icon="fe:question" class="pre-icon"></Icon>
      </el-tooltip>
      <el-switch
        v-model="beControled"
        size="large"
        :inactive-text="themeControl.mode.text[0]"
        :active-text="themeControl.mode.text[1]"
        active-value="true"
        inactive-value="false"
        @change="() => switchCallback()"
      />
    </div>

    <el-menu-item h="full" @click="toggleTheme()">
      <button
        class="t-theme"
        style="height: var(--t-menu-item-height)"
      >
        <Icon v-if="isDark" icon="line-md:moon" width="30" height="30" color="#fff799" />
        <Icon v-else icon="line-md:sun-rising-filled-loop" width="30" height="30" color="#e18a3b" />
      </button>
    </el-menu-item>
  </el-menu>
</template>

<style scoped lang="scss">
.menu-header {
  display: flex;
  justify-content: center;
  align-items: center;
  vertical-align: middle;
}

.el-menu-demo {
  &.t-menu--horizontal > .t-menu-item:nth-child(1) {
    margin-right: auto;
  }
}

.mode-switch {
  margin: auto 0;
  .pre-icon {
    vertical-align: middle;
    margin-right: 0.5em;
  }
}

.t-theme {
  border: none;
  background: transparent;
}
</style>
