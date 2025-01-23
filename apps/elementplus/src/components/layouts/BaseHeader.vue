<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { isDark, toggleDark } from '~/composables'
</script>

<template>
  <el-menu class="el-menu-demo" mode="horizontal" :ellipsis="false" router>
    <el-menu-item index="/">
      <div class="menu-header">
        <Icon icon="mynaui:box-solid" width="40" height="40"></Icon>
        <span>Element Plus</span>
      </div>
    </el-menu-item>
    <el-sub-menu index="2">
      <template #title>
        Workspace
      </template>
      <el-menu-item index="2-1">
        item one
      </el-menu-item>
      <el-menu-item index="2-2">
        item two
      </el-menu-item>
      <el-menu-item index="2-3">
        item three
      </el-menu-item>
      <el-sub-menu index="2-4">
        <template #title>
          item four
        </template>
        <el-menu-item index="2-4-1">
          item one
        </el-menu-item>
        <el-menu-item index="2-4-2">
          item two
        </el-menu-item>
        <el-menu-item index="2-4-3">
          item three
        </el-menu-item>
      </el-sub-menu>
    </el-sub-menu>
    <el-menu-item index="3" disabled>
      Info
    </el-menu-item>
    <el-menu-item index="4">
      Orders
    </el-menu-item>

    <el-menu-item h="full" @click="toggleDark()">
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

.t-theme {
  border: none;
  background: transparent;
}
</style>
