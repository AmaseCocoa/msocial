<script setup lang="ts" generic="T">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useVirtualizer } from '@tanstack/vue-virtual';

const props = defineProps<{
    data: T[],
    getItemKey?: (item: T) => string | number,
    containerClass?: string,
    itemClass?: string
    listClass?: string
}>();

const elemRef = ref<HTMLElement | null>(null);
const topRef = ref<HTMLElement | null>(null);
const topHeight = ref(0);
let topResizeObserver: ResizeObserver | undefined;

onMounted(() => {
    const topElement = topRef.value;
    if (!topElement) return;

    const measureTop = () => {
        topHeight.value = topElement.getBoundingClientRect().height;
    };

    measureTop();
    topResizeObserver = new ResizeObserver(measureTop);
    topResizeObserver.observe(topElement);
});

onBeforeUnmount(() => topResizeObserver?.disconnect());

const virtualizerOptions = computed(() => {
    const { data, getItemKey } = props;
    return {
        count: data.length,
        getScrollElement: () => elemRef.value,
        estimateSize: () => 220,
        scrollMargin: topHeight.value,
        getItemKey: getItemKey && ((index: number) => getItemKey(data[index]!)),
    };
});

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
        class="overflow-y-auto overscroll-contain flex-1 min-h-0"
        :class="props.containerClass"
    >
        <div v-if="$slots.top" ref="topRef">
            <slot name="top" />
        </div>
        <div
            :style="{
                height: `${totalSize}px`,
                width: '100%',
                position: 'relative',
            }"
            :class="props.listClass"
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
                    transform: `translateY(${row.start - topHeight}px)`
                }"
            >
                <slot :data="{ data: getCurrentData(row.index), index: row.index }" />
            </div>
        </div>
    </div>
</template>
