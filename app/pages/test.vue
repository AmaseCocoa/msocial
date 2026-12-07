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

const data = ref<Post[]>(Array.from({ length: 100 }, (_, id) => ({
    id,
    content: 'aaa'
})))
const getPostKey = (post: Post) => post.id

const userData = {
    avatarUrl: 'https://github.com/AmaseCocoa.png',
    name: 'ここあ',
    username: 'cocoa'
}

function postCreated(content: string) {
    data.value = [{ id: data.value.length, content }, ...data.value]
}
</script>

<template>
    <div class="flex flex-col flex-1 min-h-0 overflow-clip">
        <VScroll :data="data" :get-item-key="getPostKey">
            <template #top>
                <div class="rounded-lg bg-white p-3">
                    <PostForm @post-created="postCreated" />
                </div>
            </template>
            <template #default="{ data: { data } }">
                <div class="mt-2 rounded-lg bg-white p-2">
                    <Post :user="userData" v-if="data">
                        {{ data.content }}
                    </Post>
                </div>
            </template>
        </VScroll>
    </div>
</template>
