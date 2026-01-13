<template>
  <div class="h-screen flex flex-col bg-background text-foreground">
    <div class="shrink-0 border-b border-border px-6 py-3 bg-card">
      <div class="flex items-center gap-2">
        <svg
          class="w-5 h-5 text-muted-foreground"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"
          />
          <path
            fill-rule="evenodd"
            d="M3 10a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z"
            clip-rule="evenodd"
          />
        </svg>
        <h1 class="text-sm font-semibold">File Explorer</h1>
      </div>
    </div>

    <div class="flex-1 flex overflow-hidden">
      <ExplorerLayout
        :folder-structure="folderStructure"
        :selected-folder-id="selectedFolderId"
        @select-folder="selectedFolderId = $event"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import ExplorerLayout from '@/components/ExplorerLayout.vue';
import type { FolderItem } from '@/types/folder';
import { fetchFolderTree } from '@/api/folder.api';

const selectedFolderId = ref<string | null>(null);
const folderStructure = ref<FolderItem | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    isLoading.value = true;
    error.value = null;

    const data = await fetchFolderTree();
    folderStructure.value = data;

    if (data && data.id) {
      selectedFolderId.value = data.id;
    }
  } catch (e) {
    error.value =
      e instanceof Error ? e.message : 'Failed to load folder structure';
    console.error('Error loading folder structure:', e);
  } finally {
    isLoading.value = false;
  }
});
</script>
