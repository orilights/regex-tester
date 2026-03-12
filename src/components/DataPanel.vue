<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from '../composables/useStore'
import { useMatchEngine } from '../composables/useMatchEngine'
import DataItem from './DataItem.vue'

const { store, importData, clearFilter, toggleFilterUnmatched } = useStore()
const { matchMap, filteredIndices } = useMatchEngine()

const unmatchedCount = computed(() => {
  let count = 0
  for (let i = 0; i < store.dataEntries.length; i++) {
    if (!matchMap.value.has(i)) count++
  }
  return count
})

const activeRuleName = computed(() => {
  if (!store.filterRuleId) return null
  return store.rules.find((r) => r.id === store.filterRuleId)?.name ?? null
})

function parseAndImport(text: string) {
  try {
    const parsed = JSON.parse(text)
    if (Array.isArray(parsed)) {
      importData(parsed)
    } else {
      alert('导入的内容不是 JSON 数组')
    }
  } catch {
    alert('JSON 解析失败，请检查格式')
  }
}

function handleFileImport() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json,.txt'
  input.onchange = () => {
    const file = input.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => parseAndImport(reader.result as string)
    reader.readAsText(file)
  }
  input.click()
}

async function handleClipboardImport() {
  try {
    const text = await navigator.clipboard.readText()
    parseAndImport(text)
  } catch {
    alert('无法读取剪贴板，请检查浏览器权限')
  }
}
</script>

<template>
  <div class="flex flex-col h-full">
    <!-- 工具栏 -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200">
      <div class="flex items-center gap-2">
        <h2 class="text-sm font-semibold text-gray-700">
          数据列表
          <span class="font-normal text-gray-400 ml-1">
            ({{ filteredIndices.length }}/{{ store.dataEntries.length }})
          </span>
        </h2>
      </div>
      <div class="flex gap-1">
        <button
          @click="handleFileImport"
          class="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
        >
          从文件导入
        </button>
        <button
          @click="handleClipboardImport"
          class="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
        >
          从剪贴板导入
        </button>
      </div>
    </div>

    <!-- 过滤栏 -->
    <div
      v-if="store.filterRuleId || store.filterUnmatched"
      class="flex items-center gap-2 px-4 py-2 bg-blue-50 border-b border-blue-100"
    >
      <span class="text-xs text-blue-600">
        <template v-if="store.filterRuleId">正在过滤: {{ activeRuleName }}</template>
        <template v-else>仅显示未匹配项</template>
      </span>
      <button
        @click="clearFilter"
        class="text-xs px-1.5 py-0.5 rounded bg-blue-100 text-blue-600 hover:bg-blue-200"
      >
        清除过滤
      </button>
    </div>

    <div class="flex items-center gap-3 px-4 py-2 border-b border-gray-100">
      <label class="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
        <input
          type="checkbox"
          :checked="store.filterUnmatched"
          @change="toggleFilterUnmatched"
          class="rounded border-gray-300"
        />
        仅未匹配
        <span v-if="store.dataEntries.length > 0" class="text-gray-400">({{ unmatchedCount }})</span>
      </label>
    </div>

    <!-- 数据列表 -->
    <div class="flex-1 overflow-y-auto p-3 space-y-2">
      <DataItem
        v-for="idx in filteredIndices"
        :key="idx"
        :entry="store.dataEntries[idx]"
        :index="idx"
        :matchPath="store.matchPath"
        :matchedRules="matchMap.get(idx) ?? []"
      />
      <p v-if="store.dataEntries.length === 0" class="text-sm text-gray-400 text-center py-8">
        暂无数据，请通过上方按钮导入 JSON 数组
      </p>
      <p
        v-else-if="filteredIndices.length === 0"
        class="text-sm text-gray-400 text-center py-8"
      >
        无匹配结果
      </p>
    </div>
  </div>
</template>
