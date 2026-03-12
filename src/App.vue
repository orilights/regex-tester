<script setup lang="ts">
import SettingsBar from './components/SettingsBar.vue'
import RulePanel from './components/RulePanel.vue'
import DataPanel from './components/DataPanel.vue'
</script>

<template>
  <div class="h-screen flex flex-col bg-gray-50 text-gray-800">
    <!-- 顶栏 -->
    <header class="shrink-0 border-b border-gray-200 bg-white">
      <div class="flex items-center justify-between px-4 py-2">
        <h1 class="text-base font-bold text-gray-800">Regex Tester</h1>
      </div>
      <SettingsBar />
    </header>

    <!-- 主内容区 -->
    <div class="flex flex-1 min-h-0">
      <!-- 左侧规则面板 -->
      <aside class="w-80 shrink-0 border-r border-gray-200 bg-white flex flex-col">
        <RulePanel />
      </aside>

      <!-- 右侧数据面板 -->
      <main class="flex-1 min-w-0 flex flex-col">
        <DataPanel />
      </main>
    </div>
  </div>
</template>
