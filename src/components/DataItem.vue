<script setup lang="ts">
import type { Rule } from '../composables/useStore'
import { resolvePath } from '../utils/resolvePath'

const props = defineProps<{
  entry: unknown
  index: number
  matchPath: string
  matchedRules: Rule[]
}>()

function ruleColor(id: string): string {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0
  const hue = ((hash % 360) + 360) % 360
  return `hsl(${hue}, 65%, 45%)`
}

function displayText(): string {
  return resolvePath(props.entry, props.matchPath)
}
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white p-3 hover:border-gray-300 transition-colors">
    <div class="flex items-start gap-2">
      <span class="text-xs text-gray-400 mt-0.5 shrink-0 font-mono">#{{ index + 1 }}</span>
      <div class="min-w-0 flex-1">
        <p class="text-sm text-gray-800 break-all font-mono leading-relaxed">{{ displayText() }}</p>
        <div v-if="matchedRules.length > 0" class="flex flex-wrap gap-1.5 mt-2">
          <span
            v-for="rule in matchedRules"
            :key="rule.id"
            class="inline-flex items-center text-xs px-2 py-0.5 rounded-full text-white"
            :style="{ backgroundColor: ruleColor(rule.id) }"
          >
            {{ rule.name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
