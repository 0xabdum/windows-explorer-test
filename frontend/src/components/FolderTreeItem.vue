<template>
  <div>
    <button
      class="w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-sm transition-colors"
      :class="[
        isSelected
          ? 'bg-primary/10 text-primary font-medium'
          : 'text-foreground hover:bg-muted/50',
      ]"
      @click="$emit('selectFolder', item.id)"
    >
      <div
        v-if="item.children && item.children.length > 0"
        class="w-4 h-4 shrink-0"
        @click.stop="isExpanded = !isExpanded"
      >
        <svg
          class="w-full h-full transition-transform duration-200"
          :class="{ 'rotate-90': isExpanded }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
      <div v-else class="w-4 shrink-0" />

      <div class="w-4 h-4 shrink-0">
        <svg
          v-if="item.children"
          class="w-full h-full"
          :class="isExpanded ? 'text-primary' : 'text-muted-foreground'"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            d="M2 6a2 2 0 012-2h4l2-2h4a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
          />
        </svg>
        <svg
          v-else
          class="w-full h-full text-muted-foreground"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            d="M8 16.5a2 2 0 11-4 0 2 2 0 014 0zM15 16.5a2 2 0 11-4 0 2 2 0 014 0z"
          />
          <path
            d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h4.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 100-2 1 1 0 000 2z"
          />
        </svg>
      </div>

      <span class="flex-1 text-left truncate">{{ item.name }}</span>
    </button>

    <div
      v-if="isExpanded && item.children && item.children.length > 0"
      class="ml-2"
    >
      <FolderTreeItem
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        :selected-id="selectedId"
        :level="level + 1"
        @select-folder="$emit('selectFolder', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { FolderItem } from '@/types/folder';

interface Props {
  item: FolderItem;
  selectedId: string | null;
  level: number;
}

const props = defineProps<Props>();
defineEmits<{
  selectFolder: [id: string];
}>();

const isExpanded = ref(false);

const isSelected = computed(() => props.selectedId === props.item.id);
</script>
