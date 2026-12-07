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
    <div class="flex rounded-lg p-3 bg-white">
        <div class="w-full h-full">
            <div class="flex flex-col h-full">
                <VScroll :data="data">
                    <template #top>
                        <PostForm @post-created="postCreated" />
                    </template>
                    <template #default="{ data: { data, index }}">
                        <Post :user="userData" :key="data.id" v-if="data">
                            {{ data.content }}
                        </Post>
                    </template>
                </VScroll>
            </div>
        </div>
    </div>
</template>
