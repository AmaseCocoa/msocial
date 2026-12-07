<script setup lang="ts">
const emit = defineEmits<{
    postCreated: [content: string]
}>()

const postContent = ref<string | null>(null);
async function createPost() {
    if (postContent.value) {
        emit('postCreated', postContent.value)
        postContent.value = null;
    }
}
</script>

<template>
    <div class="w-full h-49 border-b py-3">
        <div class="flex p-2">
            <img src="https://github.com/AmaseCocoa.png" class="h-13 rounded-full" />
            <textarea class="w-full h-32 bg-white resize-none p-2 focus:outline-none" placeholder="What's happened?"
            v-model="postContent"></textarea>
        </div>
        <div class="flex gap-2 px-2">
            <div class="ml-auto">
                <button class="py-1 px-5 rounded-full border border-blue-300 text-blue-300"
                    :class="{ 'border-blue-400 text-blue-400': postContent }" @click="createPost"
                    :disabled="!postContent">
                    投稿
                </button>
            </div>
        </div>
    </div>
</template>
