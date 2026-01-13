<template>
  <div class="flex-1 flex flex-col overflow-hidden bg-background">
    <div
      v-if="folder"
      class="shrink-0 border-b border-border px-6 py-4 bg-card"
    >
      <p class="text-xs text-muted-foreground font-medium">{{ folder.name }}</p>
    </div>

    <div class="flex-1 overflow-auto p-6">
      <div
        v-if="
          (!folder || !folder.children || folder.children.length === 0) &&
          folder?.type !== 'file'
        "
        class="h-full flex flex-col items-center justify-center text-center"
      >
        <svg
          class="w-16 h-16 text-muted-foreground/30 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
        <p class="text-muted-foreground text-sm">This folder is empty</p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <div
          v-for="item in folder.children"
          :key="item.id"
          class="group flex flex-col items-center gap-2 p-3 rounded-lg transition-colors hover:bg-muted/50 cursor-pointer"
        >
          <div
            class="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors"
          >
            <svg
              v-if="item.children"
              class="w-6 h-6 text-primary"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M2 6a2 2 0 012-2h4l2-2h4a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
              />
            </svg>
            <svg
              v-else
              class="w-6 h-6 text-muted-foreground"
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

          <p
            class="text-xs font-medium text-foreground text-center truncate max-w-full w-12"
          >
            {{ item.name }}
          </p>

          <p v-if="item.children" class="text-xs text-muted-foreground">
            {{ item.children.length }} item{{
              item.children.length !== 1 ? 's' : ''
            }}
          </p>
          <p v-else class="text-xs text-muted-foreground">{{ item.size }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FolderItem } from '@/types/folder';

interface Props {
  folder: FolderItem | null;
  selectedId: string | null;
}

defineProps<Props>();
</script>
