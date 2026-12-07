<script setup lang="ts"></script>

<template>
    <div class="w-full h-screen bg-gray-200">
        <div class="grid grid-cols-7 justify-center p-3 h-full">
            <div class="col-span-2"></div>
            <div class="col-span-3 p-3 h-full">
                <div class="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2 h-full">
                    <slot />
                </div>
            </div>
            <div class="col-span-2"></div>
        </div>
    </div>
</template>
