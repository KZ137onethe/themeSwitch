<script setup lang="ts">
import BaseHeader from '~/components/layouts/BaseHeader.vue';
import BaseSide from '~/components/layouts/BaseSide.vue';
import Logo from "~/components/Logo.vue";
import Hello from "~/components/Hello.vue";
import Test from "~/components/Test.vue";
</script>

<template>
  <el-config-provider namespace="t">
    <base-header />
    <div class="main-container">
      <base-side />
      <div style="width: 100%; padding: 1rem 0; overflow: auto;">
        <logo></logo>
        <hello msg="Hello Vue 3 + Element Plus + Vite" style="text-align: center"></hello>
        <test></test>
      </div>
    </div>
  </el-config-provider>
</template>

<style scoped lang="scss">
.main-container {
  display: flex;
  height: calc(100vh - var(--t-menu-item-height) - 4px);
}
</style>
