<script setup lang="ts" generic="T">
import { ref, computed } from 'vue';
import { useVirtualizer } from '@tanstack/vue-virtual';

const props = defineProps<{
    data: T[],
    containerClass?: string,
    itemClass?: string
}>();

const elemRef = ref<HTMLElement | null>(null);

const virtualizerOptions = computed(() => ({
    count: props.data.length,
    getScrollElement: () => elemRef.value,
    estimateSize: () => 220,
}));

const virtualizer = useVirtualizer(virtualizerOptions);

const virtualRows = computed(() => virtualizer.value.getVirtualItems());
const totalSize = computed(() => virtualizer.value.getTotalSize());

const getCurrentData = (index: number) => {
    return props.data[index];
};
</script>

<template>
    <div
        ref="elemRef"
        class="overflow-y-auto h-full min-h-0"
        :class="props.containerClass"
    >
        <div
            :style="{
                height: `${totalSize}px`,
                width: '100%',
                position: 'relative',
            }"
        >
            <div
                v-for="row in virtualRows"
                :key="String(row.key)"
                :data-index="row.index"
                :ref="(el) => virtualizer.measureElement(el as HTMLElement)"
                :class="props.itemClass"
                :style="{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    transform: `translateY(${row.start}px)`,
                }"
            >
                <slot name="top" v-if="row.index === 0" />
                <slot :data="{ data: getCurrentData(row.index), index: row.index }" />
            </div>
        </div>
    </div>
</template>
