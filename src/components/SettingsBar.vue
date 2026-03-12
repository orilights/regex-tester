<script setup lang="ts">
import { useStore } from '../composables/useStore'

const { store } = useStore()
</script>

<template>
  <div class="flex items-center gap-3 px-4 py-2 bg-gray-50 border-b border-gray-200">
    <label class="text-xs text-gray-500 shrink-0">匹配路径</label>
    <input
      v-model="store.matchPath"
      class="flex-1 text-sm font-mono bg-white border border-gray-200 rounded px-2 py-1 focus:border-blue-400 focus:outline-none"
      placeholder="留空匹配整条数据，或填写属性路径如 name 或 user.email"
    />
  </div>
</template>
