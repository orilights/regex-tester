import { reactive, watch } from 'vue'
import { getItem, setItem } from '../utils/storage'

export interface Rule {
  id: string
  name: string
  pattern: string
}

export interface Store {
  rules: Rule[]
  dataEntries: unknown[]
  matchPath: string
  filterRuleId: string | null
  filterUnmatched: boolean
}

const STORAGE_KEY = 'regex-test-store'

function createId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const saved = getItem<Partial<Store>>(STORAGE_KEY, {})

const store = reactive<Store>({
  rules: saved.rules ?? [],
  dataEntries: saved.dataEntries ?? [],
  matchPath: saved.matchPath ?? '',
  filterRuleId: null,
  filterUnmatched: false,
})

watch(
  () => ({ rules: store.rules, dataEntries: store.dataEntries, matchPath: store.matchPath }),
  (val) => setItem(STORAGE_KEY, val),
  { deep: true },
)

export function useStore() {
  function addRule() {
    store.rules.push({ id: createId(), name: '新规则', pattern: '' })
  }

  function updateRule(id: string, patch: Partial<Omit<Rule, 'id'>>) {
    const rule = store.rules.find((r) => r.id === id)
    if (rule) Object.assign(rule, patch)
  }

  function deleteRule(id: string) {
    const idx = store.rules.findIndex((r) => r.id === id)
    if (idx !== -1) store.rules.splice(idx, 1)
    if (store.filterRuleId === id) store.filterRuleId = null
  }

  function importData(entries: unknown[]) {
    store.dataEntries = entries
  }

  function importRules(rules: Rule[]) {
    store.rules = rules.map((r) => ({ ...r, id: r.id || createId() }))
  }

  function exportRules(): Rule[] {
    return JSON.parse(JSON.stringify(store.rules))
  }

  function setFilterRule(id: string | null) {
    store.filterRuleId = id
    if (id) store.filterUnmatched = false
  }

  function toggleFilterUnmatched() {
    store.filterUnmatched = !store.filterUnmatched
    if (store.filterUnmatched) store.filterRuleId = null
  }

  function clearFilter() {
    store.filterRuleId = null
    store.filterUnmatched = false
  }

  return {
    store,
    addRule,
    updateRule,
    deleteRule,
    importData,
    importRules,
    exportRules,
    setFilterRule,
    toggleFilterUnmatched,
    clearFilter,
  }
}
