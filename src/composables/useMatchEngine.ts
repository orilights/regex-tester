import { computed } from 'vue'
import { useStore, type Rule } from './useStore'
import { resolvePath } from '../utils/resolvePath'

function tryRegex(pattern: string): RegExp | null {
  try {
    return new RegExp(pattern)
  } catch {
    return null
  }
}

export function useMatchEngine() {
  const { store } = useStore()

  const matchMap = computed(() => {
    const map = new Map<number, Rule[]>()
    const compiled = store.rules
      .map((r) => ({ rule: r, regex: tryRegex(r.pattern) }))
      .filter((c) => c.regex !== null) as { rule: Rule; regex: RegExp }[]

    store.dataEntries.forEach((entry, idx) => {
      const text = resolvePath(entry, store.matchPath)
      const matched: Rule[] = []
      for (const { rule, regex } of compiled) {
        if (regex.test(text)) matched.push(rule)
      }
      if (matched.length > 0) map.set(idx, matched)
    })
    return map
  })

  const filteredIndices = computed(() => {
    const indices: number[] = []
    for (let i = 0; i < store.dataEntries.length; i++) {
      if (store.filterRuleId) {
        const matched = matchMap.value.get(i)
        if (matched?.some((r) => r.id === store.filterRuleId)) indices.push(i)
      } else if (store.filterUnmatched) {
        if (!matchMap.value.has(i)) indices.push(i)
      } else {
        indices.push(i)
      }
    }
    return indices
  })

  const ruleMatchCounts = computed(() => {
    const counts = new Map<string, number>()
    for (const rules of matchMap.value.values()) {
      for (const r of rules) {
        counts.set(r.id, (counts.get(r.id) ?? 0) + 1)
      }
    }
    return counts
  })

  return { matchMap, filteredIndices, ruleMatchCounts }
}
