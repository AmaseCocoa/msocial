<script setup lang="ts"></script>

<template>
    <div class="w-full h-screen min-h-0 overflow-hidden bg-gray-200">
        <div class="grid grid-cols-7 grid-rows-1 justify-center p-3 h-full min-h-0">
            <div class="col-span-2"></div>
            <div class="col-span-3 p-3 h-full min-h-0 flex flex-col">
                <div class="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2">
                    <slot />
                </div>
            </div>
            <div class="col-span-2"></div>
        </div>
    </div>
</template>
