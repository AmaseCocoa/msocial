<script setup lang="ts">
import { IconHeart, IconMessageCircle } from '@tabler/icons-vue';

const { user } = defineProps<{
    user: {
        avatarUrl: string,
        name: string,
        username: string
    }
}>();
</script>

<template>
    <div class="grid p-3">
        <div class="flex gap-2 justify-start w-full">
            <img :src="user.avatarUrl" class="h-15 rounded-full" />
            <div class="flex flex-col py-1">
                <div class="flex gap-1 justify-start items-center">
                    <span class="font-bold">{{ user.name }}</span>
                    <span class="text-sm">@{{ user.username }}</span>
                    <span class="ml-1 text-xs text-gray-400">n分前</span>
                </div>
                <div class="ml-1">
                    <div>
                        <slot />
                    </div>
                    <div class="flex gap-3 pt-2 text-gray-400 items-center">
                        <div class="flex gap-1 items-center">
                            <IconMessageCircle :size="18" />
                            <span>0</span>
                        </div>
                        <div class="flex gap-1 items-center">
                            <IconHeart :size="18" />
                            <span>10</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
