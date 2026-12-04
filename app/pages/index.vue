<script setup lang="ts">
definePageMeta({
  layout: {
    name: false,
  },
})
</script>

<template>
    <div class="bg-[url(/images/tokyo.jpg)] bg-cover flex items-center justify-center">
        <div class="bg-white rounded-lg shadow-lg w-96">
            <nav class="w-full flex gap-2 justify-center">
                <NuxtLink class="text-gray-600 py-4 px-6 block hover:text-blue-500 focus:outline-none text-blue-500 border-b-2 font-medium border-blue-500">
                    ログイン
                </NuxtLink>
                <NuxtLink class="text-gray-600 py-4 px-6 block hover:text-blue-500 focus:outline-none">
                    新規登録
                </NuxtLink>
            </nav>
            <div class="flex justify-center gap-2 p-6">
                <form class="flex flex-col gap-2">
                    <div class="grid">
                        <input id="email" placeholder="Email Address" class="py-3 pl-4 pr-8 border border-gray-300 rounded-md" type="email" />
                    </div>
                    <div class="grid">
                        <input id="password" placeholder="Password" class="py-3 pl-4 pr-8 border border-gray-300 rounded-md" type="password" />
                    </div>
                    <button class="mt-4 py-2 rounded-md bg-blue-500 text-white" type="submit">ログイン</button>
                </form>
            </div>
        </div>
    </div>
</template>

<style lang="css" scoped>
.hr-text {
    color: #636363;
    overflow: visible;
    text-align: center;
    height: 5px;
}

.hr-text:after {
    background: #fff;
    content: var(--hr-text);
    padding: 0 4px;
    position: relative;
    top: -13px;
}
</style>
