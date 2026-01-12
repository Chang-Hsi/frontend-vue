<!-- src/components/cases/CasesCard.vue -->
<template>
  <component
    :is="to ? RouterLink : 'article'"
    :to="to || undefined"
    class="group flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all duration-300 hover:shadow-[0_12px_26px_rgba(0,0,0,0.16)] outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] focus-visible:ring-offset-4"
    :aria-label="cardAriaLabel"
  >
    <figure class="w-full">
      <div class="h-[200px] w-full overflow-hidden bg-gray-100 sm:h-[220px]">
        <img
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          :src="item.coverUrl"
          :alt="imgAlt"
          loading="lazy"
          decoding="async"
        />
      </div>

      <figcaption class="sr-only">
        {{ imgAlt }}
      </figcaption>
    </figure>

    <!-- 文字區：固定高度，讓每張卡一致 -->
    <div class="flex flex-1 flex-col px-6 py-6 sm:px-7 min-h-[120px]">
      <!-- 標題：固定 2 行 -->
      <h3
        class="text-[18px] font-bold leading-snug text-[#0B63CE] line-clamp-1 min-h-[32px]"
      >
        {{ item.title }}
      </h3>

      <!-- 內文：固定 3 行 -->
      <p class="mt-4 text-[16px] leading-7 text-[#111827] line-clamp-4 min-h-[64px]">
        {{ item.desc }}
      </p>
    </div>
  </component>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";

const props = defineProps({
  item: { type: Object, default: () => ({}) },
  to: { type: [String, Object], default: "" },
});

const imgAlt = computed(() => {
  if (props.item?.imageAlt) return props.item.imageAlt;
  if (props.item?.title) return props.item.title;
  return "case image";
});

const cardAriaLabel = computed(() => {
  const t = props.item?.title || "case";
  return props.to ? `Open case: ${t}` : t;
});
</script>
