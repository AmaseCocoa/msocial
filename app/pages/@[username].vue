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

const userData = {
    avatarUrl: 'https://github.com/AmaseCocoa.png',
    name: 'ここあ',
    username: 'cocoa'
}
const data: ComputedRef<Post[]> = computed(() => (Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    content: 'aaa'
}))))
</script>

<template>
    <div class="rounded-lg pb-3 bg-white">
        <div class="relative w-full">
            <div id="header">
                <img src="https://ak-store.amase.cc/misskey/2844167b-f564-4b88-a36b-5226c4f5de92.webp"
                    class="rounded-lg w-full" />
            </div>
            <div class="absolute bottom-0 w-full bg-white h-20">
            </div>
            <div class="absolute bottom-10 left-10">
                <img src="https://ak-store.amase.cc/misskey/45e007d2-e220-46ec-9012-b17bcb0ab285.jpg"
                    class="rounded-lg h-25" />
            </div>
        </div>
        <div class="mt-3 ml-7 p-3 w-full">
            <div class="relative">
                <div class="absolute bottom-0 w-full">
                    <h1 class="text-xl font-bold">ここあ</h1>
                    <span class="text-sm text-gray-500">@cocoa</span>
                </div>
            </div>
            <div class="mt-3">
                <p>テスト用</p>
            </div>
        </div>
    </div>
    <div class="grid grid-cols-2 gap-2 bg-gray-200">
        <div class="flex justify-center bg-white rounded-xl py-2">
            <span class="text-md">ポスト</span>
        </div>
        <div class="flex justify-center bg-gray-200 rounded-xl py-2">
            <span class="text-md">ポスト</span>
        </div>
    </div>
    <div class="flex flex-col gap-3 bg-gray-200 h-full">
        <VList :data="data" style="height: 100%" #default="{ item }">
            <div class="bg-white rounded-lg p-3 mb-3">
                <Post :user="userData" :key="item.id">
                    {{ item.content }}
                </Post>
            </div>
        </VList>
    </div>
</template>
