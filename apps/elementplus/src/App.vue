<script setup lang="ts">
import BaseHeader from '~/components/layouts/BaseHeader.vue';
import BaseSide from '~/components/layouts/BaseSide.vue';

</script>

<template>
  <el-config-provider namespace="t">
    <base-header>
      <div class="main-container">
        <base-side>
          hello
        </base-side>
      </div>
    </base-header>
  </el-config-provider>
</template>

<style scoped lang="scss"></style>