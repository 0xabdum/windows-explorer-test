<template>
  <div class="flex flex-1 overflow-hidden">
    <div
      class="w-80 border-r border-border bg-card overflow-hidden flex flex-col"
    >
      <div class="flex-1 overflow-y-auto">
        <div class="p-3">
          <FolderTree
            :items="folderStructure?.children"
            :selected-id="selectedFolderId"
            @select-folder="$emit('selectFolder', $event)"
          />
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-hidden flex flex-col">
      <FolderContent
        :folder="getSelectedFolder(folderStructure, selectedFolderId)"
        :selected-id="selectedFolderId"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FolderItem } from '@/types/folder';
import FolderTree from './FolderTree.vue';
import FolderContent from './FolderContent.vue';

interface Props {
  folderStructure: FolderItem | null;
  selectedFolderId: string | null;
}

defineProps<Props>();
defineEmits<{
  selectFolder: [id: string];
}>();

const getSelectedFolder = (
  root: FolderItem | null,
  id: string | null
): FolderItem | null => {
  if (!root) return null;
  if (!id) return null;
  if (root.id === id) return root;

  const searchInChildren = (items: FolderItem[]): FolderItem | null => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children && item.children.length > 0) {
        const found = searchInChildren(item.children);
        if (found) return found;
      }
    }
    return null;
  };

  return root.children ? searchInChildren(root.children) : null;
};
</script>
