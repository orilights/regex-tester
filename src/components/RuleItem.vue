<script setup lang="ts">
import { computed } from 'vue'
import { useMatchEngine } from '../composables/useMatchEngine'

const props = defineProps<{
  id: string
  name: string
  pattern: string
  active: boolean
}>()

const emit = defineEmits<{
  (e: 'update', patch: { name?: string; pattern?: string }): void
  (e: 'delete'): void
  (e: 'select'): void
}>()

const { ruleMatchCounts } = useMatchEngine()

const matchCount = computed(() => ruleMatchCounts.value.get(props.id) ?? 0)

const isValidPattern = computed(() => {
  if (!props.pattern) return true
  try {
    new RegExp(props.pattern)
    return true
  } catch {
    return false
  }
})

function ruleColor(id: string): string {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0
  const hue = ((hash % 360) + 360) % 360
  return `hsl(${hue}, 65%, 45%)`
}
</script>

<template>
  <div
    class="group rounded-lg border p-3 transition-all"
    :class="active ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-white hover:border-gray-300'"
  >
    <div class="flex items-center gap-2 mb-2">
      <div class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: ruleColor(id) }" />
      <input
        :value="name"
        @input="emit('update', { name: ($event.target as HTMLInputElement).value })"
        class="flex-1 min-w-0 text-sm font-medium bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-400 focus:outline-none px-1 py-0.5"
        placeholder="规则名称"
      />
      <span
        class="text-xs px-1.5 py-0.5 rounded-full shrink-0"
        :class="matchCount > 0 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'"
      >
        {{ matchCount }}
      </span>
      <button
        @click.stop="emit('delete')"
        class="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all text-sm p-0.5"
        title="删除规则"
      >
        ✕
      </button>
    </div>
    <div class="flex items-center gap-1">
      <span class="text-xs text-gray-400 shrink-0 font-mono">/</span>
      <input
        :value="pattern"
        @input="emit('update', { pattern: ($event.target as HTMLInputElement).value })"
        class="flex-1 min-w-0 text-sm font-mono bg-gray-50 rounded px-2 py-1 border"
        :class="!isValidPattern ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-blue-400'"
        @focus.stop
        placeholder="正则表达式"
      />
      <span class="text-xs text-gray-400 shrink-0 font-mono">/</span>
    </div>
    <p v-if="!isValidPattern" class="text-xs text-red-500 mt-1 ml-3">正则表达式语法错误</p>
    <button
      @click="emit('select')"
      class="mt-2 text-xs text-blue-500 hover:text-blue-700 hover:underline"
    >
      {{ active ? '取消过滤' : '过滤匹配数据' }}
    </button>
  </div>
</template>
