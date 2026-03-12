<script setup lang="ts">
import { useStore } from '../composables/useStore'
import RuleItem from './RuleItem.vue'

const { store, addRule, updateRule, deleteRule, importRules, exportRules, setFilterRule } = useStore()

function handleExport() {
  const data = JSON.stringify(exportRules(), null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'regex-rules.json'
  a.click()
  URL.revokeObjectURL(url)
}

function handleImport() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = () => {
    const file = input.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const rules = JSON.parse(reader.result as string)
        if (Array.isArray(rules)) importRules(rules)
        else alert('文件内容不是有效的规则数组')
      } catch {
        alert('文件解析失败，请检查 JSON 格式')
      }
    }
    reader.readAsText(file)
  }
  input.click()
}

function handleSelectRule(id: string) {
  setFilterRule(store.filterRuleId === id ? null : id)
}
</script>

<template>
  <div class="flex flex-col h-full">
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200">
      <h2 class="text-sm font-semibold text-gray-700">匹配规则</h2>
      <div class="flex gap-1">
        <button
          @click="handleImport"
          class="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          title="导入规则"
        >
          导入
        </button>
        <button
          @click="handleExport"
          class="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          title="导出规则"
        >
          导出
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-3 space-y-2">
      <RuleItem
        v-for="rule in store.rules"
        :key="rule.id"
        :id="rule.id"
        :name="rule.name"
        :pattern="rule.pattern"
        :active="store.filterRuleId === rule.id"
        @update="(patch) => updateRule(rule.id, patch)"
        @delete="deleteRule(rule.id)"
        @select="handleSelectRule(rule.id)"
      />
      <p v-if="store.rules.length === 0" class="text-sm text-gray-400 text-center py-8">
        暂无规则，点击下方按钮添加
      </p>
    </div>

    <div class="p-3 border-t border-gray-200">
      <button
        @click="addRule"
        class="w-full py-2 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
      >
        + 添加规则
      </button>
    </div>
  </div>
</template>
