<script setup lang="ts">
import { VList } from "virtua/vue";

definePageMeta({
    layout: {
        name: 'logged-in',
    },
})

type Post = {
    id: number,
    content: string
}

const data: ComputedRef<Post[]> = computed(() => (Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    content: 'aaa'
}))))

const userData = {
    avatarUrl: 'https://github.com/AmaseCocoa.png',
    name: 'ここあ',
    username: 'cocoa'
}

function postCreated(arg1: string) {
    const d = {
        id: data.value.length + 1,
        content: arg1
    }
    data.value.unshift(d)
    console.log(d);
}
</script>

<template>
    <div class="rounded-lg p-3 bg-white">
        <div class="w-full h-full">
            <div class="flex flex-col ">
                <VList :data="data" style="height: 100vh" #default="{ item, index }">
                    <PostForm v-if="index === 0" @post-created="postCreated" />
                    <Post :user="userData" :key="item.id">
                        {{ item.content }}
                    </Post>
                </VList>
            </div>
        </div>
    </div>
</template>
