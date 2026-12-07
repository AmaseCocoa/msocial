<script setup lang="ts">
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
    <div class="flex flex-col flex-1 min-h-0 overflow-clip rounded-lg bg-white">
        <VScroll :data="data">
            <template #top>
                <div class="p-3">
                    <PostForm @post-created="postCreated" />
                </div>
            </template>
            <template #default="{ data: { data } }">
                <div class="p-3">
                    <Post :user="userData" :key="data.id" v-if="data">
                        {{ data.content }}
                    </Post>
                </div>
            </template>
        </VScroll>
    </div>
</template>
