<template>
  <div class="space-y-0.5">
    <FolderTreeItem
      v-for="item in items"
      :key="item.id"
      :item="item"
      :selected-id="selectedId"
      :level="0"
      @select-folder="$emit('selectFolder', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { FolderItem } from '@/types/folder';
import FolderTreeItem from './FolderTreeItem.vue';

interface Props {
  items: FolderItem[] | undefined;
  selectedId: string | null;
}

defineProps<Props>();
defineEmits<{
  selectFolder: [id: string];
}>();
</script>
